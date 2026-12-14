import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Rss,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import {
  type BlogIndexPayload,
  fetchBlogIndex,
  prefetchBlogPost,
} from '../lib/blogCache'
import { applyPageSeo } from '../lib/seo'
import { getBlogIndexSchemaGraph } from '../lib/schemas'

export interface BlogPostSummary {
  title: string
  description: string
  slug: string
  category: string
  tags: string[]
  publishedAt: string
  readingTime: number
  featured: boolean
}

const POSTS_PER_PAGE = 15

export function BlogIndexPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void
}) {
  const [data, setData] = useState<BlogIndexPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState<'newest' | 'shortest' | 'az'>('newest')
  const [page, setPage] = useState(1)

  useEffect(() => {
    applyPageSeo({
      title: 'Galaxy Blog — Android Gallery, Privacy & Photography Guides',
      description:
        'Practical guides on Android photo organization, on-device CLIP AI search, media privacy, RAW and HEIC formats, editing, and storage management.',
      path: '/blog',
      jsonLd: getBlogIndexSchemaGraph(),
    })
  }, [])

  useEffect(() => {
    let active = true
    fetchBlogIndex()
      .then((json) => {
        if (active) {
          setData(json)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filteredPosts = useMemo(() => {
    if (!data) return []
    const q = deferredSearch.trim().toLowerCase()
    const list = data.posts.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false
      }
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      )
    })

    if (sortBy === 'shortest') {
      return [...list].sort((a, b) => a.readingTime - b.readingTime)
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title))
    }
    return list
  }, [data, deferredSearch, selectedCategory, sortBy])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  )
  const safePage = Math.min(page, totalPages)
  const pagedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  )

  const featuredPosts = useMemo(
    () => (data?.posts.filter((p) => p.featured).slice(0, 3) || []),
    [data]
  )

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22 }}
      className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12"
    >
      {/* Top Back + RSS Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="nb-press lg-btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-semibold sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.25} />
          Back to Home
        </button>

        <a
          href="/rss.xml"
          target="_blank"
          rel="noreferrer"
          className="nb-press lg-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold text-[#2563EB] hover:bg-white"
        >
          <Rss className="h-3.5 w-3.5" strokeWidth={2.25} />
          RSS Feed
        </a>
      </div>

      {/* Header */}
      <div className="lg-glass-strong mt-6 rounded-[28px] p-6 sm:p-9">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0369A1]">
          <BookOpen className="h-3.5 w-3.5" strokeWidth={2.25} />
          GALAXY FIELD NOTES • {data ? `${data.total} GUIDES` : 'LOADING...'}
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
          Android Gallery, Privacy & Media Guides
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#475569] sm:text-base">
          Practical, no-fluff engineering and workflow guides on photo
          organization, on-device AI search, encryption vaults, EXIF metadata,
          and modern Android media formats.
        </p>

        {/* Search & Sort Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-full border border-white/80 bg-white/75 px-4 py-2.5 shadow-2xs backdrop-blur-md focus-within:bg-white focus-within:ring-2 focus-within:ring-[#3B82F6]/25">
            <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search 300+ guides by topic, format, or keyword..."
              className="w-full bg-transparent text-sm font-medium text-[#0F172A] outline-none placeholder:text-[#64748B]"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setPage(1)
                }}
                aria-label="Clear search"
              >
                <X className="h-4 w-4 text-[#64748B] hover:text-[#0F172A]" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'newest' | 'shortest' | 'az')
            }
            aria-label="Sort articles"
            className="lg-btn-glass rounded-full px-4 py-2.5 font-display text-xs font-semibold outline-none sm:text-sm"
          >
            <option value="newest">Sort: Newest</option>
            <option value="shortest">Sort: Quickest Read</option>
            <option value="az">Sort: Title A–Z</option>
          </select>
        </div>

        {/* Category Filter Pills */}
        {data && (
          <div className="mt-4 flex flex-wrap gap-2">
            {['All', ...data.categories].map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat)
                    setPage(1)
                  }}
                  className={`nb-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'lg-btn-primary'
                      : 'lg-glass text-[#334155] hover:bg-white/85 hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Featured Strip (only on page 1 when unfiltered) */}
      {!search && selectedCategory === 'All' && safePage === 1 && featuredPosts.length > 0 && (
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#2563EB]" />
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Featured Deep Dives
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onMouseEnter={() => prefetchBlogPost(post.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${post.slug}`)
                }}
                className="nb-card-lift flex flex-col justify-between rounded-[22px] border border-[#4F46E5]/20 bg-[#F8F9FF] p-5 text-left"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#4F46E5]/20 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#141518]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs font-medium leading-relaxed text-[#52555E]">
                    {post.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#4F46E5]">
                  <span>{post.readingTime} min read</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="mt-8 flex items-center justify-between text-xs font-bold text-[#555555]">
        <span>
          Showing {pagedPosts.length} of {filteredPosts.length} articles
        </span>
        <span>
          Page {safePage} of {totalPages}
        </span>
      </div>

      {/* Articles Grid */}
      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="lg-glass h-52 animate-pulse rounded-3xl"
            />
          ))}
        </div>
      ) : pagedPosts.length === 0 ? (
        <div className="lg-glass-strong mt-6 rounded-3xl p-10 text-center">
          <p className="font-display text-lg font-bold text-[#0F172A]">
            No articles match &ldquo;{search}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pagedPosts.map((post) => {
            return (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onMouseEnter={() => prefetchBlogPost(post.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${post.slug}`)
                }}
                className="lg-glass-strong nb-card-lift flex flex-col justify-between rounded-3xl p-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-semibold text-[#0369A1]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
                      <Clock className="h-3 w-3" /> {post.readingTime} min
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#0F172A]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs font-medium leading-relaxed text-[#475569]">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/60 pt-3 text-[11px] font-semibold text-[#2563EB]">
                  <span className="inline-flex items-center gap-1 text-[#64748B]">
                    <Calendar className="h-3 w-3" /> {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="nb-press lg-btn-glass rounded-full px-4 py-2 text-xs font-semibold disabled:opacity-40"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              (p) =>
                p === 1 ||
                p === totalPages ||
                Math.abs(p - safePage) <= 2
            )
            .map((p, idx, arr) => {
              const prev = arr[idx - 1]
              const showGap = prev && p - prev > 1
              return (
                <span key={p} className="inline-flex items-center gap-2">
                  {showGap && <span className="px-1 text-xs font-semibold text-[#64748B]">…</span>}
                  <button
                    type="button"
                    onClick={() => {
                      setPage(p)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`nb-press h-9 min-w-[36px] rounded-full px-3 text-xs font-semibold ${
                      p === safePage
                        ? 'lg-btn-primary'
                        : 'lg-glass text-[#0F172A] hover:bg-white'
                    }`}
                  >
                    {p}
                  </button>
                </span>
              )
            })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="nb-press lg-btn-glass rounded-full px-4 py-2 text-xs font-semibold disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </motion.main>
  )
}
