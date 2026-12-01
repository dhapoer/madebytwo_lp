import { shared } from '$lib/content';
import { alternates } from '$lib/lang';

export const prerender = true;

// Every page lists its language twins, same list as the <head> hreflang links.
export function GET() {
  const links = alternates
    .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${shared.siteUrl}${a.path}"/>`)
    .join('\n');
  const pages = [...new Set(alternates.map((a) => a.path))];
  const urls = pages.map((p) => `  <url>\n    <loc>${shared.siteUrl}${p}</loc>\n${links}\n  </url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
