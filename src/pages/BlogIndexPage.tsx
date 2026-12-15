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
import { OSWindow } from '../components/OSWindow'
import { PixelNotebookIcon } from '../components/PixelIcons'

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
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="retro-btn-secondary inline-flex h-11 items-center gap-2 bg-white px-4"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
          <span>BACK TO HOME</span>
        </a>

        <a
          href="/rss.xml"
          target="_blank"
          rel="noreferrer"
          className="retro-btn-amber inline-flex h-11 items-center gap-1.5 px-4"
        >
          <Rss className="h-4 w-4" strokeWidth={2.4} />
          <span>RSS FEED</span>
        </a>
      </div>

      {/* Header OS Window */}
      <div className="mt-6">
        <OSWindow
          title={`BLOG_INDEX.EXE — ${data ? `${data.total} GUIDES` : 'LOADING'}`}
          badge="FIELD NOTES"
          icon={<PixelNotebookIcon className="h-4 w-4" />}
        >
          <span className="inline-flex items-center gap-1.5 border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.04em] text-[#FFFBF2]">
            <BookOpen className="h-3.5 w-3.5" strokeWidth={2.5} />
            GALAXY FIELD NOTES • {data ? `${data.total} GUIDES` : 'LOADING...'}
          </span>
          <h1 className="mt-4 font-pixel text-[24px] uppercase leading-[1.28] text-[#1E1410] sm:text-[34px]">
            ANDROID GALLERY, PRIVACY &amp; MEDIA GUIDES
          </h1>
          <p className="mt-3 max-w-2xl font-mono-os text-[13px] leading-[22px] text-[#6B5649] sm:text-[14px]">
            Practical, no-fluff engineering and workflow guides on photo
            organization, on-device AI search, encryption vaults, EXIF metadata,
            and modern Android media formats.
          </p>

          {/* Search & Sort Controls */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2.5 border-2 border-[#1E1410] bg-[#FFFBF2] px-3.5 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-[#1E1410]" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
                placeholder="Search 300+ guides by topic, format, or keyword..."
                className="w-full bg-transparent font-mono-os text-[13px] text-[#1E1410] outline-none placeholder:text-[#6B5649]/70"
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
                  <X className="h-4 w-4 text-[#1E1410]" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'newest' | 'shortest' | 'az')
              }
              aria-label="Sort articles"
              className="border-2 border-[#1E1410] bg-[#FFFBF2] px-4 py-2.5 font-pixel text-[11px] uppercase text-[#1E1410] outline-none"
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
                    className={`border-2 border-[#1E1410] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.04em] transition-colors ${
                      active
                        ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                        : 'bg-[#FFFBF2] text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FFFBF2]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          )}
        </OSWindow>
      </div>

      {/* Featured Strip (only on page 1 when unfiltered) */}
      {!search && selectedCategory === 'All' && safePage === 1 && featuredPosts.length > 0 && (
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#d8202a]" />
            <h2 className="font-display text-[24px] uppercase tracking-[0.24px] text-[#1b150d]">
              FEATURED DEEP DIVES
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-3">
            {featuredPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                onMouseEnter={() => prefetchBlogPost(post.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${post.slug}`)
                }}
                className="retro-plate flex flex-col justify-between bg-[#f8f4eb] p-5 text-left transition-colors hover:bg-white"
              >
                <div>
                  <span className="inline-block bg-[#d8202a] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-white">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-display text-[22px] uppercase leading-[27px] text-[#1b150d]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-[22px] text-[#1b150d]">
                    {post.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#1b150d]/30 pt-3 font-mono text-[12px] font-bold text-[#1b150d]">
                  <span>{post.readingTime} MIN READ</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="mt-8 flex items-center justify-between border-2 border-[#1E1410] bg-[#FAF3E6] px-4 py-2 font-mono text-xs font-bold text-[#1E1410]">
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
              className="h-52 animate-pulse rounded-[22px] border border-[#111111]/12/20 bg-white/70"
            />
          ))}
        </div>
      ) : pagedPosts.length === 0 ? (
        <div className="mt-6 rounded-[24px] border border-[#111111]/12 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-[#111111]">
            No articles match &ldquo;{search}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#555555]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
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
                className="retro-card flex flex-col justify-between p-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="border border-[#1b150d] bg-white px-2 py-0.5 font-mono text-[11px] uppercase text-[#1b150d]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#1b150d]">
                      <Clock className="h-3 w-3" /> {post.readingTime} min
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[22px] uppercase leading-[27px] text-[#1b150d]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[14px] leading-[22px] text-[#1b150d]/85">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1b150d]/25 pt-3 font-mono text-[11px] text-[#1b150d]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#d8202a]">
                    READ <ArrowRight className="h-3.5 w-3.5" />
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
            className="retro-btn-secondary h-10 bg-white px-4 text-[14px] disabled:opacity-40"
          >
            PREVIOUS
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
                  {showGap && <span className="px-1 text-xs font-bold">…</span>}
                  <button
                    type="button"
                    onClick={() => {
                      setPage(p)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`h-10 min-w-[40px] border-2 border-[#1E1410] px-3 font-pixel text-[11px] ${
                      p === safePage
                        ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                        : 'bg-[#FFFBF2] text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FFFBF2]'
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
            className="retro-btn-secondary h-10 bg-white px-4 text-[14px] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </motion.main>
  )
}
