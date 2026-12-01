import { shared } from '$lib/content';

export const prerender = true;

// One page for now; add a <url> per route as the site grows.
export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${shared.siteUrl}/</loc></url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
