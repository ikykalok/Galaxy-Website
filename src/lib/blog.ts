import rawPosts from '../data/generated-blogs.json'
import type { BlogPost } from './blog-schema'

const ALL_POSTS: BlogPost[] = rawPosts as BlogPost[]

export function getAllPosts(): BlogPost[] {
  return ALL_POSTS
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return ALL_POSTS.find((p) => p.slug === slug)
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (!category || category === 'All') return ALL_POSTS
  return ALL_POSTS.filter((p) => p.category === category)
}

export function getAllCategories(): string[] {
  return Array.from(new Set(ALL_POSTS.map((p) => p.category)))
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return ALL_POSTS.filter(
    (p) =>
      p.slug !== post.slug &&
      (p.cluster === post.cluster || p.category === post.category)
  ).slice(0, limit)
}
