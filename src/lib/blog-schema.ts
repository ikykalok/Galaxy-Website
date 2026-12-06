import { z } from 'zod'

export const FaqSchema = z.object({
  question: z.string().min(10),
  answer: z.string().min(20),
})

export const BlogFrontmatterSchema = z.object({
  title: z.string().min(20).max(80),
  slug: z
    .string()
    .min(3)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase kebab-case'),
  metaTitle: z.string().min(20).max(65),
  metaDescription: z.string().min(110).max(165),
  excerpt: z.string().min(40).max(220),
  category: z.string().min(3),
  tags: z.array(z.string().min(2)).min(2).max(6),
  primaryKeyword: z.string().min(3),
  secondaryKeywords: z.array(z.string().min(2)).min(1).max(6),
  searchIntent: z.enum([
    'informational',
    'comparison',
    'troubleshooting',
    'tutorial',
    'listicle',
  ]),
  cluster: z.string().min(3),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.object({
    name: z.string().min(2),
    role: z.string().min(2),
  }),
  readingTime: z.number().int().min(1).max(30),
  featured: z.boolean(),
  status: z.enum(['draft', 'published']),
  coverAlt: z.string().min(10),
  faqs: z.array(FaqSchema).min(3).max(6),
})

export type BlogFrontmatter = z.infer<typeof BlogFrontmatterSchema>

export interface BlogPost extends BlogFrontmatter {
  content: string
}
