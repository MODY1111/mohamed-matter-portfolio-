// Absolute base URL for metadata, sitemap and share images.
// Vercel exposes the production domain; fall back to the known live URL so
// previews and local builds never resolve share images to localhost.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.URL ?? "https://mohamed-matter-portfolio.vercel.app";
