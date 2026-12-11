import type { SiteConfig } from "@/config/site";

export function generateRobotsTxt(site: SiteConfig): string {
  const origin = site.siteUrl.replace(/\/+$/, "");

  if (!site.isIndexable) {
    return [
      "# Preview / Non-Production Deployment",
      "User-agent: *",
      "Disallow: /",
      "",
    ].join("\n");
  }

  const trainingDirective = site.allowAiTraining ? "Allow: /" : "Disallow: /";
  const trainingNote = site.allowAiTraining
    ? "# AI model training crawlers (permitted by site configuration)"
    : "# AI model training crawlers (blocked separately from search citability until owner opts in)";

  return [
    "# BOKURA Accounting and Bookkeeping L.L.C — Robots Directives",
    "# Search indexing and AI search citability are separated from AI model training.",
    "",
    "# Standard Search Engines",
    "User-agent: Googlebot",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: Applebot",
    "Allow: /",
    "Disallow: /api/",
    "",
    "# AI Search Citability & User-Triggered Fetchers",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: Perplexity-User",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: Claude-SearchBot",
    "Allow: /",
    "Disallow: /api/",
    "",
    "User-agent: Claude-User",
    "Allow: /",
    "Disallow: /api/",
    "",
    trainingNote,
    "User-agent: GPTBot",
    trainingDirective,
    "",
    "User-agent: Google-Extended",
    trainingDirective,
    "",
    "User-agent: ClaudeBot",
    trainingDirective,
    "",
    "User-agent: Applebot-Extended",
    trainingDirective,
    "",
    "User-agent: CCBot",
    trainingDirective,
    "",
    "User-agent: Bytespider",
    trainingDirective,
    "",
    "# Default Fallback",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
}
