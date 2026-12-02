/**
 * The site's public origin, for absolute URLs in metadata, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL once the site has its own domain. On Vercel the production
 * domain is provided at build time; anywhere else it falls back to localhost.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
