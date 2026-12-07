import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '@data/airports';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const [articles, guides, tutorials, knowledge] = await Promise.all([
    getCollection('articles'),
    getCollection('guides'),
    getCollection('tutorials'),
    getCollection('knowledge'),
  ]);

  const reviewItems = AIRPORTS.map((b) => ({
    title: `${b.name}（${b.englishName}）2026机场评测：套餐价格与线路分析`,
    description: b.tagline,
    pubDate: new Date(b.updatedAt),
    link: `/reviews/${b.reviewSlug}/`,
  }));

  const contentItems = [
    ...articles.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.pubDate,
      link: `/articles/${e.id}/`,
    })),
    ...guides.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.pubDate,
      link: `/guides/${e.id}/`,
    })),
    ...tutorials.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.pubDate,
      link: `/tutorials/${e.id}/`,
    })),
    ...knowledge.map((e) => ({
      title: e.data.title,
      description: e.data.description,
      pubDate: e.data.pubDate,
      link: `/knowledge/${e.id}/`,
    })),
  ];

  const items = [...reviewItems, ...contentItems].sort(
    (a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()
  );

  return rss({
    title: `${SITE.name} (${SITE.englishName})`,
    description: SITE.description,
    site: context.site ?? SITE.domain,
    items,
    customData: `<language>${SITE.lang}</language>`,
  });
}
