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
const CARD_TONES = ['bg-[#ECEFD9]', 'bg-[#E5E8CE]/60', 'bg-[#ECEFD9]']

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
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="sage-press inline-flex items-center gap-2 rounded-full border border-[#2B3325]/30 bg-[#ECEFD9] px-5 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          <span>Back to Home</span>
        </a>

        <a
          href="/rss.xml"
          target="_blank"
          rel="noreferrer"
          className="sage-press inline-flex items-center gap-1.5 rounded-full border border-[#2B3325]/30 bg-[#ECEFD9] px-4 py-2 text-xs font-normal text-[#2B3325] hover:border-[#2B3325]"
        >
          <Rss className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>RSS Feed</span>
        </a>
      </div>

      {/* Header */}
      <div className="mt-7 rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
            <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
            Galaxy Field Notes • {data ? `${data.total} Guides` : 'Loading...'}
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/16" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Android Gallery, Privacy &amp; Media Guides
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Practical, no-fluff engineering and workflow guides on photo
          organization, on-device AI search, encryption vaults, EXIF metadata,
          and modern Android media formats.
        </p>

        {/* Search & Sort Controls */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[#2B3325]/25 bg-[#E5E8CE]/80 px-4 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-[#5F6D56]" strokeWidth={1.6} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search 300+ guides by topic, format, or keyword..."
              className="w-full bg-transparent text-sm text-[#2B3325] outline-none placeholder:text-[#5F6D56]/75"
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
                <X className="h-4 w-4 text-[#5F6D56]" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'newest' | 'shortest' | 'az')
            }
            aria-label="Sort articles"
            className="rounded-full border border-[#2B3325]/30 bg-[#DCE0C3] px-4 py-2.5 text-xs font-medium text-[#2B3325] outline-none sm:text-sm"
          >
            <option value="newest">Sort: Newest</option>
            <option value="shortest">Sort: Quickest Read</option>
            <option value="az">Sort: Title A–Z</option>
          </select>
        </div>

        {/* Category Filter Pills */}
        {data && (
          <div className="mt-5 flex flex-wrap gap-2">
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
                  className={`sage-press rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                    active
                      ? 'border-[#3F5036] bg-[#3F5036] text-[#F1F3E2]'
                      : 'border-[#2B3325]/20 bg-transparent text-[#2B3325]/85 hover:border-[#2B3325]/50 hover:bg-[#E5E8CE]'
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
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#3F5036]" strokeWidth={1.6} />
            <h2 className="font-display text-lg font-medium text-[#2B3325]">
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
                className="sage-card-lift flex flex-col justify-between rounded-2xl border border-[#3F5036]/30 bg-[#DCE0C3] p-5 text-left"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-2.5 py-0.5 text-[11px] font-medium text-[#2B3325]">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[#2B3325]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5F6D56]">
                    {post.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-medium text-[#3F5036]">
                  <span>{post.readingTime} min read</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="mt-9 flex items-center justify-between text-xs text-[#5F6D56]">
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
              className="h-52 animate-pulse rounded-2xl border border-[#2B3325]/12 bg-[#ECEFD9]/60"
            />
          ))}
        </div>
      ) : pagedPosts.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-10 text-center">
          <p className="font-display text-lg font-medium text-[#2B3325]">
            No articles match &ldquo;{search}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#5F6D56]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pagedPosts.map((post, idx) => {
            const bg = CARD_TONES[idx % CARD_TONES.length]
            return (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onMouseEnter={() => prefetchBlogPost(post.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${post.slug}`)
                }}
                className={`sage-card-lift flex flex-col justify-between rounded-2xl border border-[#2B3325]/14 p-5 text-left ${bg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#2B3325]/20 bg-[#E5E8CE]/80 px-2.5 py-0.5 text-[10px] font-medium text-[#2B3325]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#5F6D56]">
                      <Clock className="h-3 w-3" strokeWidth={1.5} /> {post.readingTime} min
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-medium leading-snug text-[#2B3325]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5F6D56]">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#2B3325]/12 pt-3 text-[11px] font-medium text-[#2B3325]">
                  <span className="inline-flex items-center gap-1 text-[#5F6D56]">
                    <Calendar className="h-3 w-3" strokeWidth={1.5} /> {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#3F5036]">
                    Read <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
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
            className="sage-press rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-4 py-2 text-xs font-medium text-[#2B3325] disabled:opacity-40"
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
                  {showGap && <span className="px-1 text-xs text-[#5F6D56]">…</span>}
                  <button
                    type="button"
                    onClick={() => {
                      setPage(p)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`sage-press h-9 min-w-[36px] rounded-full border px-3 text-xs font-medium ${
                      p === safePage
                        ? 'border-[#3F5036] bg-[#3F5036] text-[#F1F3E2]'
                        : 'border-[#2B3325]/20 bg-[#ECEFD9] text-[#2B3325]'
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
            className="sage-press rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-4 py-2 text-xs font-medium text-[#2B3325] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </motion.main>
  )
}
