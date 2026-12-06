import type { BlogPostSummary } from '../pages/BlogIndexPage'

export interface BlogIndexPayload {
  total: number
  categories: string[]
  posts: BlogPostSummary[]
}

export interface CompiledBlogPost {
  title: string
  description: string
  slug: string
  category: string
  tags: string[]
  publishedAt: string
  updatedAt: string
  author: string
  readingTime: number
  wordCount: number
  faq: { question: string; answer: string }[]
  toc: { level: number; text: string; id: string }[]
  html: string
  related: {
    title: string
    description: string
    slug: string
    category: string
    readingTime: number
  }[]
}

let indexCache: BlogIndexPayload | null = null
let indexPromise: Promise<BlogIndexPayload> | null = null
const postCache = new Map<string, CompiledBlogPost>()
const postPromises = new Map<string, Promise<CompiledBlogPost>>()

export async function fetchBlogIndex(): Promise<BlogIndexPayload> {
  if (indexCache) return indexCache
  if (!indexPromise) {
    indexPromise = fetch('/blog-index.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load blog index')
        return res.json() as Promise<BlogIndexPayload>
      })
      .then((data) => {
        indexCache = data
        return data
      })
      .finally(() => {
        indexPromise = null
      })
  }
  return indexPromise
}

export async function fetchBlogPost(slug: string): Promise<CompiledBlogPost> {
  const cached = postCache.get(slug)
  if (cached) return cached

  let pending = postPromises.get(slug)
  if (!pending) {
    pending = fetch(`/blog-posts/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Post not found')
        return res.json() as Promise<CompiledBlogPost>
      })
      .then((data) => {
        postCache.set(slug, data)
        return data
      })
      .finally(() => {
        postPromises.delete(slug)
      })
    postPromises.set(slug, pending)
  }
  return pending
}

export function prefetchBlogPost(slug: string): void {
  if (postCache.has(slug) || postPromises.has(slug)) return
  void fetchBlogPost(slug).catch(() => {})
}
