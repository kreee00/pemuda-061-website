import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    author: z.string(),
    image: z.string().optional(),
    lang: z.enum(['ms', 'en', 'zh', 'ta']).default('ms'),
  }),
});

const scholarships = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    provider: z.string(),
    deadline: z.string(),
    link: z.string(),
    lang: z.enum(['ms', 'en', 'zh', 'ta']).default('ms'),
  }),
});

const faq = defineCollection({
    type: 'content',
    schema: z.object({
        question: z.string(),
        order: z.number(),
        lang: z.enum(['ms', 'en', 'zh', 'ta']).default('ms'),
    }),
});

const achievements = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        date: z.string(),
        description: z.string(),
        image: z.string().optional(),
        lang: z.enum(['ms', 'en', 'zh', 'ta']).default('ms'),
    }),
});

export const collections = {
  'articles': articles,
  'scholarships': scholarships,
  'faq': faq,
  'achievements': achievements,
};
