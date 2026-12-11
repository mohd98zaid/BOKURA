/**
 * IndexNow submission helper — submits ONLY explicitly changed URLs.
 * Usage:
 *   SITE_URL=https://your-domain.com INDEXNOW_KEY=yourkey node scripts/seo/indexnow-submit.mjs /services/vat-filing-compliance/
 */
const siteUrl = (process.env.SITE_URL || "").replace(/\/+$/, "");
const key = process.env.INDEXNOW_KEY?.trim();
const paths = process.argv.slice(2).filter((p) => p.startsWith("/"));

if (!siteUrl || !key) {
  console.error("Missing SITE_URL or INDEXNOW_KEY environment variable.");
  process.exit(1);
}

if (paths.length === 0) {
  console.error("Provide at least one changed relative path (e.g. /services/vat-filing-compliance/).");
  process.exit(1);
}

const host = new URL(siteUrl).host;
const urlList = paths.map((p) => `${siteUrl}${p.endsWith("/") ? p : `${p}/`}`);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${siteUrl}/${key}.txt`,
    urlList,
  }),
});

console.log(`[indexnow] Submitted ${urlList.length} URL(s) -> HTTP ${response.status}`);
if (!response.ok) {
  console.error(await response.text());
  process.exit(1);
}
