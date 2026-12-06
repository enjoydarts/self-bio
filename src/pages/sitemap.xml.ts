import type { APIRoute } from 'astro';
import { getPublicProjects } from '../lib/server/projects';
import { locales, pagePath, site } from '../lib/site';

export const GET: APIRoute = () => {
  const slugs = [undefined, ...getPublicProjects().map(({ slug }) => slug)];
  const entries = slugs.flatMap((slug) => {
    const alternates = [...locales, 'x-default' as const].map((language) =>
      `<xhtml:link rel="alternate" hreflang="${language}" href="${site.url + pagePath(language === 'x-default' ? 'en' : language, slug)}"/>`
    ).join('');
    return locales.map((locale) => `<url><loc>${site.url + pagePath(locale, slug)}</loc>${alternates}</url>`);
  });
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
  return new Response(sitemap, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
