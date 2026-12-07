import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '@data/airports';
import { SITE } from '@data/site';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const guides = await getCollection('guides');
  const knowledge = await getCollection('knowledge');
  const tutorials = await getCollection('tutorials');

  const entries: SitemapEntry[] = [
    { path: '/', lastmod: SITE.lastUpdated, changefreq: 'daily', priority: '1.0' },
    { path: '/recommend/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { path: '/ranking/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { path: '/brands/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { path: '/pricing/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { path: '/compare/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { path: '/reviews/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { path: '/knowledge/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { path: '/tutorials/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { path: '/faq/', lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.7' },
    { path: '/about/', lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.6' },
    { path: '/changelog/', lastmod: SITE.lastUpdated, changefreq: 'weekly', priority: '0.5' },
    { path: '/privacy/', lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { path: '/disclaimer/', lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { path: '/disclosure/', lastmod: SITE.lastUpdated, changefreq: 'monthly', priority: '0.4' },
  ];

  for (const airport of AIRPORTS) {
    entries.push({
      path: `/brands/${airport.slug}/`,
      lastmod: airport.updatedAt || SITE.lastUpdated,
      changefreq: 'weekly',
      priority: '0.8',
    });
    entries.push({
      path: `/reviews/${airport.reviewSlug}/`,
      lastmod: airport.updatedAt || SITE.lastUpdated,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  for (const item of articles) {
    entries.push({
      path: `/articles/${item.id}/`,
      lastmod: item.data.updatedDate.toISOString().slice(0, 10),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  for (const item of guides) {
    entries.push({
      path: `/guides/${item.id}/`,
      lastmod: item.data.updatedDate.toISOString().slice(0, 10),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  for (const item of knowledge) {
    entries.push({
      path: `/knowledge/${item.id}/`,
      lastmod: item.data.updatedDate.toISOString().slice(0, 10),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  for (const item of tutorials) {
    entries.push({
      path: `/tutorials/${item.id}/`,
      lastmod: item.data.updatedDate.toISOString().slice(0, 10),
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  const urlsXml = entries
    .map(
      (e) => `  <url>
    <loc>${SITE.domain}${e.path}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
