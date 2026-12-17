export type SupportedLang = "en" | "ar";
export type SupportedLocale = "en-AE" | "ar-AE";

export interface SiteConfig {
  siteUrl: string;
  brandName: string;
  legalBusinessName: string;
  defaultLocale: SupportedLocale;
  supportedLocales: readonly SupportedLocale[];
  isPreviewDeployment: boolean;
  isIndexable: boolean;
  allowAiTraining: boolean;
  verification: {
    google?: string;
    bing?: string;
  };
  analytics: {
    ga4MeasurementId?: string;
    clarityProjectId?: string;
    indexNowKey?: string;
  };
  inquiryEndpoint: string;
}

const PREVIEW_HOST_PATTERNS = [
  /\.replit\.app$/i,
  /\.repl\.co$/i,
  /\.vercel\.app$/i,
  /\.netlify\.app$/i,
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /^0\.0\.0\.0$/,
];

function isPreviewHostname(hostname: string): boolean {
  return PREVIEW_HOST_PATTERNS.some((pattern) => pattern.test(hostname));
}

function readEnv(key: string): string | undefined {
  if (typeof process !== "undefined" && process.env) {
    const val = process.env[key];
    if (val && val.trim().length > 0) return val.trim();
  }
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  if (metaEnv) {
    const val = metaEnv[key] ?? metaEnv[`VITE_${key}`];
    if (val && val.trim().length > 0) return val.trim();
  }
  return undefined;
}

/**
 * Forwards non-secret public configuration into `process.env.VITE_*` before Vite bundles
 * client code so browser hydration preserves the exact same `SITE_URL`, indexability flags,
 * and analytics IDs as server-side prerendering.
 */
export function syncPublicViteEnv(): void {
  if (typeof process === "undefined" || !process.env) return;

  const publicKeys = [
    "SITE_URL",
    "ALLOW_PREVIEW_BUILD",
    "SITE_INDEXABLE",
    "ALLOW_AI_TRAINING",
    "GA4_MEASUREMENT_ID",
    "CLARITY_PROJECT_ID",
    "GOOGLE_SITE_VERIFICATION",
    "BING_VERIFICATION",
  ] as const;

  for (const key of publicKeys) {
    const val = process.env[key]?.trim();
    if (val && !process.env[`VITE_${key}`]) {
      process.env[`VITE_${key}`] = val;
    }
  }

  if (
    !process.env.VITE_SITE_URL &&
    process.env.VERCEL === "1" &&
    process.env.VERCEL_ENV === "production"
  ) {
    const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
    if (prodHost) {
      const normalized = prodHost.startsWith("http") ? prodHost : `https://${prodHost}`;
      try {
        const parsed = new URL(normalized);
        if (!isPreviewHostname(parsed.hostname)) {
          process.env.VITE_SITE_URL = parsed.origin;
        }
      } catch {
        // Ignore malformed host
      }
    }
  }
}

export function validateSiteUrl(rawUrl: string | undefined, options?: { allowPreview?: boolean; requireStrict?: boolean }): {
  origin: string;
  isPreview: boolean;
} {
  const allowPreview = options?.allowPreview ?? readEnv("ALLOW_PREVIEW_BUILD") === "true";
  const requireStrict = options?.requireStrict ?? false;

  if (!rawUrl) {
    if (requireStrict && !allowPreview) {
      throw new Error(
        "Missing SITE_URL (or VITE_SITE_URL) for production build. Refusing to emit canonical tags with an unverified origin.",
      );
    }
    return { origin: "http://localhost:3000", isPreview: true };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid SITE_URL "${rawUrl}". Must be a valid HTTPS origin (e.g. https://bokura.example).`);
  }

  const isPreviewHost = isPreviewHostname(parsed.hostname);

  if (parsed.protocol !== "https:" && !isPreviewHost) {
    throw new Error(`Invalid SITE_URL protocol "${parsed.protocol}". Production canonical URLs must use https://.`);
  }

  if (requireStrict && isPreviewHost && !allowPreview) {
    throw new Error(
      `Refusing to run production SEO build against preview/local host "${parsed.hostname}". Set a verified custom domain in SITE_URL, or set ALLOW_PREVIEW_BUILD=true for staging (which adds noindex).`,
    );
  }

  return {
    origin: parsed.origin,
    isPreview: isPreviewHost || allowPreview,
  };
}

export function getSiteConfig(options?: { requireStrictUrl?: boolean }): SiteConfig {
  let rawSiteUrl = readEnv("SITE_URL") ?? readEnv("VITE_SITE_URL");
  let inferredVercelPreview = false;

  if (!rawSiteUrl && readEnv("VERCEL") === "1") {
    const vercelEnv = readEnv("VERCEL_ENV");
    const vercelHost =
      vercelEnv === "production"
        ? readEnv("VERCEL_PROJECT_PRODUCTION_URL") ?? readEnv("VERCEL_URL")
        : readEnv("VERCEL_URL") ?? readEnv("VERCEL_BRANCH_URL");

    if (vercelHost) {
      rawSiteUrl = vercelHost.startsWith("http") ? vercelHost : `https://${vercelHost}`;
      const isVercelPreviewHost = /\.vercel\.app$/i.test(vercelHost);
      inferredVercelPreview = vercelEnv !== "production" || isVercelPreviewHost;
    }
  }

  if (!rawSiteUrl && typeof window !== "undefined") {
    const windowOrigin = window.location?.origin;
    const isWindowPreview =
      !windowOrigin || !windowOrigin.startsWith("http") || isPreviewHostname(window.location.hostname);

    if (!isWindowPreview && typeof document !== "undefined") {
      const canonicalHref = document.head?.querySelector('link[rel="canonical"]')?.getAttribute("href");
      if (canonicalHref) {
        try {
          const canonicalUrl = new URL(canonicalHref);
          if (!isPreviewHostname(canonicalUrl.hostname)) {
            rawSiteUrl = canonicalUrl.origin;
          }
        } catch {
          // Ignore malformed canonical tag and fall back to window.location.origin
        }
      }
    }

    if (!rawSiteUrl && windowOrigin && windowOrigin.startsWith("http")) {
      rawSiteUrl = windowOrigin;
    }
  }

  const allowPreviewEnv = readEnv("ALLOW_PREVIEW_BUILD");
  const allowPreview =
    allowPreviewEnv !== undefined ? allowPreviewEnv === "true" : inferredVercelPreview ? true : undefined;

  const { origin, isPreview } = validateSiteUrl(rawSiteUrl, {
    requireStrict: options?.requireStrictUrl,
    allowPreview,
  });

  const explicitIndexable = readEnv("SITE_INDEXABLE");
  const isIndexable = explicitIndexable ? explicitIndexable === "true" && !isPreview : !isPreview;

  return {
    siteUrl: origin,
    brandName: "BOKURA",
    legalBusinessName: "BOKURA Accounting and Bookkeeping L.L.C",
    defaultLocale: "en-AE",
    supportedLocales: ["en-AE", "ar-AE"],
    isPreviewDeployment: isPreview,
    isIndexable,
    allowAiTraining: readEnv("ALLOW_AI_TRAINING") === "true",
    verification: {
      google: readEnv("GOOGLE_SITE_VERIFICATION") ?? readEnv("VITE_GOOGLE_SITE_VERIFICATION"),
      bing: readEnv("BING_VERIFICATION") ?? readEnv("VITE_BING_VERIFICATION"),
    },
    analytics: {
      ga4MeasurementId: readEnv("GA4_MEASUREMENT_ID") ?? readEnv("VITE_GA4_MEASUREMENT_ID"),
      clarityProjectId: readEnv("CLARITY_PROJECT_ID") ?? readEnv("VITE_CLARITY_PROJECT_ID"),
      indexNowKey: readEnv("INDEXNOW_KEY") ?? readEnv("VITE_INDEXNOW_KEY"),
    },
    inquiryEndpoint: readEnv("VITE_INQUIRY_ENDPOINT") ?? "/api/inquiries",
  };
}

/**
 * Trailing slash policy: all indexable page paths end with a trailing slash (e.g. "/", "/services/", "/ar/services/").
 */
export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.split("?")[0]?.split("#")[0] || "/";
  if (clean === "/") return "/";
  const withLeading = clean.startsWith("/") ? clean : `/${clean}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

export function buildCanonicalUrl(siteUrl: string, pathname: string): string {
  const normalized = normalizeRoutePath(pathname);
  return `${siteUrl.replace(/\/+$/, "")}${normalized}`;
}

export function detectLangFromPath(pathname: string): SupportedLang {
  const normalized = normalizeRoutePath(pathname);
  return normalized === "/ar/" || normalized.startsWith("/ar/") ? "ar" : "en";
}

export function getLocaleForLang(lang: SupportedLang): SupportedLocale {
  return lang === "ar" ? "ar-AE" : "en-AE";
}
