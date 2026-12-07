import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const baseContentSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  keywordTarget: z.string().optional(),
  answerSummary: z.string(),
  readingTime: z.string().default('8 分钟'),
  featured: z.boolean().default(false),
  faq: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
  schema: baseContentSchema.extend({
    airportSlug: z.string(),
    brandName: z.string(),
    brandEnglishName: z.string().optional(),
    dataBasis: z.string().default('基于公开套餐资料、官方协议说明与机速研究所编辑部结构化分析'),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: baseContentSchema.extend({
    topicCluster: z.string().default('2026机场推荐'),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: baseContentSchema.extend({
    difficulty: z.enum(['入门', '进阶', '专业']).default('入门'),
  }),
});

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tutorials' }),
  schema: baseContentSchema.extend({
    platform: z.string().default('全平台'),
    clientName: z.string().optional(),
  }),
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/knowledge' }),
  schema: baseContentSchema.extend({
    subSection: z.enum(['机场基础', '网络线路', '协议百科', '故障排查']),
  }),
});

export const collections = {
  reviews,
  articles,
  guides,
  tutorials,
  knowledge,
};
