import { domain } from "../data/business";
import { pages } from "../data/pages";
export function GET() {
  const paths = ["/", ...pages.map((p) => `/${p.slug}.html`)];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${domain}${path}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
