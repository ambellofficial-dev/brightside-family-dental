/** Public address of the site. Vercel sets its variable automatically; SITE_URL overrides it. */
export function siteUrl() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL);
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(host ? `https://${host}` : "http://localhost:3000");
}
