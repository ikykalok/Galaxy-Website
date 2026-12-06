import { useEffect, useMemo, useState } from 'react'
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

export interface BlogPostSummary {
  title: string
  description: string
  slug: string
  category: string
  readingTime: number
  publishedAt: string
  featured?: boolean
}

interface BlogMetaPayload {
  total: number
  perPage: number
  totalPages: number
  categories: string[]
  categoryCounts: Record<string, number>
  featured: BlogPostSummary[]
}

type CompactSearchRow = [string, string, string, number, string, string]

const CARD_PASTELS = [
  'bg-white',
  'bg-[#FFF3B0]',
  'bg-[#E5D9FF]',
  'bg-[#FFD6E4]',
  'bg-[#D7F9E9]',
  'bg-[#D6EEFF]',
]

export function BlogIndexPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void
}) {
  const [meta, setMeta] = useState<BlogMetaPayload | null>(null)
  const [pagePosts, setPagePosts] = useState<BlogPostSummary[]>([])
  const [searchRows, setSearchRows] = useState<CompactSearchRow[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState<'newest' | 'shortest' | 'az'>('newest')
  const [page, setPage] = useState(1)

  const isFiltering =
    search.trim().length > 0 ||
    selectedCategory !== 'All' ||
    sortBy !== 'newest'

  useEffect(() => {
    document.title = 'Galaxy Blog — Android Gallery, Privacy & Photography Guides'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Deep, practical guides on Android photo organization, on-device AI search, media privacy, RAW/HEIC formats, editing, and storage management.'
      )
    }
  }, [])

  useEffect(() => {
    let active = true
    fetch('/blog-meta.json')
      .then((r) => r.json())
      .then((json: BlogMetaPayload) => {
        if (active) setMeta(json)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  // Load paginated slice when browsing unfiltered newest
  useEffect(() => {
    if (isFiltering) return
    let active = true
    fetch(`/blog-pages/page-${page}.json`)
      .then((r) => r.json())
      .then((rows: BlogPostSummary[]) => {
        if (active) {
          setPagePosts(rows)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [page, isFiltering])

  // Lazy-load compact search index only when filtering/searching/sorting
  useEffect(() => {
    if (!isFiltering || searchRows !== null) return
    let active = true
    fetch('/blog-search.json')
      .then((r) => r.json())
      .then((rows: CompactSearchRow[]) => {
        if (active) {
          setSearchRows(rows)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [isFiltering, searchRows])

  const filteredAll = useMemo(() => {
    if (!isFiltering || !searchRows) return []
    const q = search.trim().toLowerCase()
    const matched: BlogPostSummary[] = []

    for (const [slug, title, category, readingTime, publishedAt, description] of searchRows) {
      if (selectedCategory !== 'All' && category !== selectedCategory) continue
      if (
        q &&
        !title.toLowerCase().includes(q) &&
        !description.toLowerCase().includes(q) &&
        !category.toLowerCase().includes(q) &&
        !slug.includes(q)
      ) {
        continue
      }
      matched.push({
        slug,
        title,
        category,
        readingTime,
        publishedAt,
        description,
      })
    }

    if (sortBy === 'shortest') {
      matched.sort((a, b) => a.readingTime - b.readingTime)
    } else if (sortBy === 'az') {
      matched.sort((a, b) => a.title.localeCompare(b.title))
    }
    return matched
  }, [isFiltering, searchRows, search, selectedCategory, sortBy])

  const perPage = meta?.perPage || 36
  const totalCount = isFiltering ? filteredAll.length : meta?.total || 0
  const totalPages = Math.max(
    1,
    isFiltering ? Math.ceil(filteredAll.length / perPage) : meta?.totalPages || 1
  )
  const safePage = Math.min(page, totalPages)

  const visiblePosts = isFiltering
    ? filteredAll.slice((safePage - 1) * perPage, safePage * perPage)
    : pagePosts

  const featuredPosts = meta?.featured?.slice(0, 3) || []

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22 }}
      className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="nb-press inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white px-5 py-2.5 font-display text-xs font-bold text-[#111111] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
          Back to Home
        </button>

        <a
          href="/rss.xml"
          target="_blank"
          rel="noreferrer"
          className="nb-press inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#FFF3B0] px-4 py-2 font-display text-xs font-bold text-[#111111]"
        >
          <Rss className="h-3.5 w-3.5" strokeWidth={2.4} />
          RSS Feed
        </a>
      </div>

      <div className="mt-6 rounded-[28px] border-[1.5px] border-[#111111] bg-[#FFFDF7] p-6 sm:p-9">
        <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#E5D9FF] px-3.5 py-1 text-xs font-bold text-[#111111]">
          <BookOpen className="h-3.5 w-3.5" strokeWidth={2.5} />
          GALAXY FIELD NOTES •{' '}
          {meta ? `${meta.total.toLocaleString()} GUIDES` : 'LOADING...'}
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Android Gallery, Privacy &amp; Media Guides
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#444444] sm:text-base">
          Deep, practical engineering and workflow guides on photo
          organization, on-device AI search, encryption vaults, EXIF metadata,
          and modern Android media formats.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-[#555555]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search 15,000+ guides by topic, format, or keyword..."
              className="w-full bg-transparent text-sm font-medium text-[#111111] outline-none placeholder:text-[#777777]"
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
                <X className="h-4 w-4 text-[#555555]" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as 'newest' | 'shortest' | 'az')
              setPage(1)
            }}
            aria-label="Sort articles"
            className="rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-4 py-2.5 font-display text-xs font-bold text-[#111111] outline-none sm:text-sm"
          >
            <option value="newest">Sort: Newest</option>
            <option value="shortest">Sort: Quickest Read</option>
            <option value="az">Sort: Title A–Z</option>
          </select>
        </div>

        {meta && (
          <div className="mt-4 flex flex-wrap gap-2">
            {['All', ...meta.categories].map((cat) => {
              const active = selectedCategory === cat
              const count =
                cat === 'All'
                  ? meta.total
                  : meta.categoryCounts?.[cat] || 0
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat)
                    setPage(1)
                  }}
                  className={`nb-press rounded-full border-[1.5px] border-[#111111] px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#FFE566] text-[#111111]'
                      : 'bg-white text-[#111111]/80 hover:bg-[#FFF3B0]'
                  }`}
                >
                  {cat} ({count.toLocaleString()})
                </button>
              )
            })}
          </div>
        )}
      </div>

      {!isFiltering && safePage === 1 && featuredPosts.length > 0 && (
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#111111]" />
            <h2 className="font-display text-lg font-bold text-[#111111]">
              Featured Deep Dives
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <button
                key={post.slug}
                type="button"
                onClick={() => onNavigate(`/blog/${post.slug}`)}
                className="nb-card-lift flex flex-col justify-between rounded-[22px] border-[1.5px] border-[#111111] bg-[#FFE566] p-5 text-left"
              >
                <div>
                  <span className="inline-block rounded-full border-[1.5px] border-[#111111] bg-white px-2.5 py-0.5 text-[11px] font-bold">
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#111111]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs font-medium leading-relaxed text-[#222222]/85">
                    {post.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-bold text-[#111111]">
                  <span>{post.readingTime} min read</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between text-xs font-bold text-[#555555]">
        <span>
          Showing {visiblePosts.length} of {totalCount.toLocaleString()} articles
        </span>
        <span>
          Page {safePage.toLocaleString()} of {totalPages.toLocaleString()}
        </span>
      </div>

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-52 animate-pulse rounded-[22px] border-[1.5px] border-[#111111]/20 bg-white/70"
            />
          ))}
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="mt-6 rounded-[24px] border-[1.5px] border-[#111111] bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-[#111111]">
            No articles match &ldquo;{search}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#555555]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, idx) => {
            const bg = CARD_PASTELS[idx % CARD_PASTELS.length]
            return (
              <button
                key={post.slug}
                type="button"
                onClick={() => onNavigate(`/blog/${post.slug}`)}
                className={`nb-card-lift flex flex-col justify-between rounded-[22px] border-[1.5px] border-[#111111] p-5 text-left ${bg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border-[1.5px] border-[#111111] bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#111111]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#444444]">
                      <Clock className="h-3 w-3" /> {post.readingTime} min
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#111111]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs font-medium leading-relaxed text-[#333333]">
                    {post.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#111111]/15 pt-3 text-[11px] font-bold text-[#111111]">
                  <span className="inline-flex items-center gap-1 text-[#444444]">
                    <Calendar className="h-3 w-3" /> {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="nb-press rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2 text-xs font-bold text-[#111111] disabled:opacity-40"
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
                  {showGap && <span className="px-1 text-xs font-bold">…</span>}
                  <button
                    type="button"
                    onClick={() => {
                      setPage(p)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`nb-press h-9 min-w-[36px] rounded-full border-[1.5px] border-[#111111] px-3 text-xs font-bold ${
                      p === safePage
                        ? 'bg-[#FFE566] text-[#111111]'
                        : 'bg-white text-[#111111]'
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
            className="nb-press rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2 text-xs font-bold text-[#111111] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </motion.main>
  )
}
