import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const solutions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/solutions' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    icon: z.string(),
    problem: z.string(),
    order: z.number(),
    features: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    benefits: z.array(z.string()),
    resultStat: z.string(),
    resultDescription: z.string(),
  }),
})

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
})

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    storeCount: z.number(),
    annualSaving: z.string(),
    challenge: z.string(),
    published: z.boolean().default(false),
  }),
})

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    author: z.string().default('Retail Ctrl Team'),
    publishedDate: z.string(), // ISO date string e.g. "2026-02-15"
    category: z.enum(['insights', 'product', 'guides', 'news']),
    published: z.boolean().default(false),
    readingTime: z.string().optional(), // e.g. "5 min read"
  }),
})

export const collections = { solutions, services, 'case-studies': caseStudies, blog }
