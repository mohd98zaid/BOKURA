export type AnalyticsEventName =
  | "service_page_view"
  | "contact_click"
  | "phone_click"
  | "email_click"
  | "whatsapp_click"
  | "inquiry_form_open"
  | "inquiry_form_start"
  | "generate_lead"
  | "language_switch"
  | "resource_download";

export interface SafeAnalyticsParams {
  page_path?: string;
  lang?: "en" | "ar";
  service_slug?: string;
  resource_slug?: string;
  target_lang?: "en" | "ar";
  cta_location?: string;
  business_type?: string;
}

const CONSENT_STORAGE_KEY = "bokura-analytics-consent";

export type ConsentChoice = "granted" | "denied" | "unset";

export function getAnalyticsConsent(): ConsentChoice {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
  } catch {
    // Storage unavailable
  }
  return "unset";
}

export function setAnalyticsConsent(choice: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Storage unavailable
  }
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

let analyticsLoaded = false;

/**
 * Dynamically injects configured GA4 and/or Microsoft Clarity scripts only after
 * explicit visitor consent has been granted. Idempotent across route transitions.
 */
export function ensureAnalyticsLoaded(config: {
  ga4MeasurementId?: string;
  clarityProjectId?: string;
}): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (analyticsLoaded || getAnalyticsConsent() !== "granted") return;

  const { ga4MeasurementId, clarityProjectId } = config;
  if (!ga4MeasurementId && !clarityProjectId) return;

  analyticsLoaded = true;

  if (ga4MeasurementId && /^G-[A-Z0-9]+$/i.test(ga4MeasurementId)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", ga4MeasurementId, { anonymize_ip: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    document.head.appendChild(script);
  }

  if (clarityProjectId && /^[a-z0-9]+$/i.test(clarityProjectId)) {
    const queue = (...args: unknown[]) => {
      const target = window.clarity as (((...a: unknown[]) => void) & { q?: unknown[] }) | undefined;
      if (target) {
        target.q = target.q || [];
        target.q.push(args);
      }
    };
    window.clarity = window.clarity || queue;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityProjectId)}`;
    document.head.appendChild(script);
  }
}

/**
 * Dispatches privacy-safe analytics events containing only structural page/action labels.
 * Never accepts or forwards personal email, phone, name, or free-text message payloads.
 */
export function trackAnalyticsEvent(
  eventName: AnalyticsEventName,
  params: SafeAnalyticsParams = {},
): void {
  if (typeof window === "undefined") return;
  if (getAnalyticsConsent() !== "granted") return;

  const safePayload: Record<string, string> = {
    event: eventName,
  };
  if (params.page_path) safePayload.page_path = params.page_path;
  if (params.lang) safePayload.lang = params.lang;
  if (params.service_slug) safePayload.service_slug = params.service_slug;
  if (params.resource_slug) safePayload.resource_slug = params.resource_slug;
  if (params.target_lang) safePayload.target_lang = params.target_lang;
  if (params.cta_location) safePayload.cta_location = params.cta_location;
  if (params.business_type) safePayload.business_type = params.business_type;

  if (typeof window.gtag === "function") {
    const { event: _event, ...rest } = safePayload;
    window.gtag("event", eventName, rest);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(safePayload);
  }
}
