import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { Router, type IRouter, type Request } from "express";
import { InquirySubmissionSchema, type InquirySubmission } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;
const MAX_TRACKED_IPS = 5000;
const MAX_FINGERPRINTS = 5000;
const SWEEP_INTERVAL_MS = 60 * 1000;
const OUTBOUND_TIMEOUT_MS = 10_000;

const ipHits = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();
let lastIpSweep = 0;
let lastFingerprintSweep = 0;

export function resetInquiryGuardsForTest(): void {
  ipHits.clear();
  recentFingerprints.clear();
  lastIpSweep = 0;
  lastFingerprintSweep = 0;
}

function getClientIp(req: Request): string {
  return req.ip || req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const windowStart = now - RATE_WINDOW_MS;

  // Sweep expired IPs at most once per minute (or when near capacity) instead of O(N) on every POST
  if (ipHits.size >= MAX_TRACKED_IPS || (ipHits.size > 250 && now - lastIpSweep >= SWEEP_INTERVAL_MS)) {
    lastIpSweep = now;
    for (const [key, timestamps] of ipHits.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        ipHits.delete(key);
      } else if (fresh.length !== timestamps.length) {
        ipHits.set(key, fresh);
      }
    }
  }

  // Cap total tracked entries if flooded faster than window expiry
  if (!ipHits.has(ip) && ipHits.size >= MAX_TRACKED_IPS) {
    const oldestKey = ipHits.keys().next().value;
    if (oldestKey) ipHits.delete(oldestKey);
  }

  const existing = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (existing.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, existing);
    return true;
  }
  existing.push(now);
  ipHits.set(ip, existing);
  return false;
}

function isDuplicateSubmission(data: InquirySubmission, now: number): boolean {
  const cutoff = now - DUPLICATE_WINDOW_MS;
  if (
    recentFingerprints.size >= MAX_FINGERPRINTS ||
    (recentFingerprints.size > 250 && now - lastFingerprintSweep >= SWEEP_INTERVAL_MS)
  ) {
    lastFingerprintSweep = now;
    for (const [k, ts] of recentFingerprints.entries()) {
      if (ts < cutoff) recentFingerprints.delete(k);
    }
  }

  if (recentFingerprints.size >= MAX_FINGERPRINTS) {
    const oldestKey = recentFingerprints.keys().next().value;
    if (oldestKey) recentFingerprints.delete(oldestKey);
  }

  const fingerprint = crypto
    .createHash("sha256")
    .update(
      `${data.email.toLowerCase()}\0${data.businessType}\0${data.language}\0${data.message.toLowerCase()}`,
    )
    .digest("hex");

  const prev = recentFingerprints.get(fingerprint);
  if (prev && prev > cutoff) {
    return true;
  }
  recentFingerprints.set(fingerprint, now);
  return false;
}

async function deliverViaWebhook(
  webhookUrl: string,
  inquiryId: string,
  data: InquirySubmission,
): Promise<void> {
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(OUTBOUND_TIMEOUT_MS),
    body: JSON.stringify({
      inquiryId,
      receivedAt: new Date().toISOString(),
      ...data,
    }),
  });
  if (!res.ok) {
    throw new Error(`Webhook delivery failed with HTTP ${res.status}`);
  }
}

async function deliverViaResend(
  apiKey: string,
  toEmail: string,
  fromEmail: string,
  inquiryId: string,
  data: InquirySubmission,
): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(OUTBOUND_TIMEOUT_MS),
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[BOKURA Inquiry ${inquiryId}] ${data.businessType} (${data.language.toUpperCase()})`,
      text: [
        `Reference ID: ${inquiryId}`,
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Business Type: ${data.businessType}`,
        `Monthly Transactions: ${data.monthlyTransactions}`,
        `Language: ${data.language}`,
        `Source Page: ${data.sourcePage}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
    }),
  });
  if (!res.ok) {
    throw new Error(`Email delivery failed with HTTP ${res.status}`);
  }
}

async function deliverToConfiguredFile(
  filePath: string,
  inquiryId: string,
  data: InquirySubmission,
): Promise<void> {
  const resolved = path.resolve(filePath);
  await fs.mkdir(path.dirname(resolved), { recursive: true });
  await fs.appendFile(
    resolved,
    `${JSON.stringify({ inquiryId, receivedAt: new Date().toISOString(), ...data })}\n`,
    "utf8",
  );
}

router.post("/inquiries", async (req, res) => {
  const now = Date.now();
  const clientIp = getClientIp(req);

  const parsed = InquirySubmissionSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      code: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Invalid inquiry payload.",
    });
    return;
  }

  const data = parsed.data;

  // Honeypot anti-spam trap: silently reject automated bots filling hidden website field
  if (data.website && data.website.trim().length > 0) {
    res.status(400).json({
      ok: false,
      code: "SPAM_REJECTED",
      message: "Submission rejected by anti-spam verification.",
    });
    return;
  }

  if (isRateLimited(clientIp, now)) {
    res.status(429).json({
      ok: false,
      code: "RATE_LIMITED",
      message: "Too many inquiries submitted recently. Please wait a few minutes before trying again.",
    });
    return;
  }

  if (isDuplicateSubmission(data, now)) {
    res.status(409).json({
      ok: false,
      code: "DUPLICATE_INQUIRY",
      message: "An identical inquiry was already received moments ago.",
    });
    return;
  }

  const webhookUrl = process.env["INQUIRY_WEBHOOK_URL"]?.trim();
  const resendApiKey = process.env["RESEND_API_KEY"]?.trim();
  const toEmail = process.env["INQUIRY_TO_EMAIL"]?.trim();
  const fromEmail =
    process.env["INQUIRY_FROM_EMAIL"]?.trim() || "BOKURA Website <onboarding@resend.dev>";
  const sinkFile = process.env["INQUIRY_SINK_FILE"]?.trim();

  if (!webhookUrl && !(resendApiKey && toEmail) && !sinkFile) {
    logger.warn(
      { sourcePage: data.sourcePage, language: data.language },
      "Inquiry rejected because no server delivery destination is configured",
    );
    res.status(503).json({
      ok: false,
      code: "DELIVERY_NOT_CONFIGURED",
      message: "Inquiry delivery destination is not configured on this server.",
    });
    return;
  }

  const inquiryId = `BKR-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

  try {
    let deliveredVia = "unknown";
    if (webhookUrl) {
      await deliverViaWebhook(webhookUrl, inquiryId, data);
      deliveredVia = "webhook";
    } else if (resendApiKey && toEmail) {
      await deliverViaResend(resendApiKey, toEmail, fromEmail, inquiryId, data);
      deliveredVia = "email";
    } else if (sinkFile) {
      await deliverToConfiguredFile(sinkFile, inquiryId, data);
      deliveredVia = "file";
    }

    // Log only non-PII operational metadata
    logger.info(
      {
        inquiryId,
        businessType: data.businessType,
        language: data.language,
        sourcePage: data.sourcePage,
        deliveredVia,
      },
      "Inquiry accepted and delivered",
    );

    res.status(201).json({
      ok: true,
      id: inquiryId,
      deliveredVia,
    });
  } catch (err) {
    logger.error({ inquiryId, err }, "Inquiry delivery failure");
    res.status(502).json({
      ok: false,
      code: "DELIVERY_FAILED",
      message: "Unable to deliver inquiry to the configured destination. Please try again shortly.",
    });
  }
});

export default router;
