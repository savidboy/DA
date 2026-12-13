import { domain } from "../data/business";
export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap.xml\n`,
  );
}
