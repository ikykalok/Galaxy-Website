import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react'
import { getAllCategories, getAllPosts } from '../lib/blog'
import type { RoutePath } from '../components/Navbar'

const PAGE_SIZE = 12
const PASTELS = [
  'bg-[#FFFDF7]',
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
  const allPosts = getAllPosts()
  const categories = ['All', ...getAllCategories()]

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return allPosts.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) {
        return false
      }
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.primaryKeyword.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [allPosts, selectedCategory, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12"
    >
      {/* Header */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#E5D9FF] px-4 py-1 text-xs font-bold text-[#111111]">
          <BookOpen className="h-3.5 w-3.5" strokeWidth={2.5} />
          GALAXY EDITORIAL • {allPosts.length} GUIDES
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Android Gallery & Photo Guides
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#444444] sm:text-base">
          Practical tutorials on organizing photos, freeing Android storage,
          protecting EXIF privacy, and getting the most out of Galaxy.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="mt-8 space-y-4">
        <div className="mx-auto flex max-w-xl items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-[#555555]" strokeWidth={2.3} />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search guides, formats, or fixes..."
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

        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat)
                  setPage(1)
                }}
                className={`nb-press rounded-full border-[1.5px] border-[#111111] px-4 py-1.5 text-xs font-bold ${
                  active
                    ? 'bg-[#FFE566] text-[#111111]'
                    : 'bg-white text-[#111111]/80 hover:bg-[#FFF3B0]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Posts Grid */}
      {paginated.length === 0 ? (
        <div className="mt-12 rounded-[26px] border-[1.5px] border-[#111111] bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-[#111111]">
            No matching guides found
          </p>
          <p className="mt-1 text-sm font-medium text-[#555555]">
            Try clearing your search or switching categories.
          </p>
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post, idx) => (
            <article
              key={post.slug}
              onClick={() => onNavigate(`/blog/${post.slug}` as RoutePath)}
              className={`nb-card-lift flex cursor-pointer flex-col justify-between rounded-[22px] border-[1.5px] border-[#111111] p-5 ${
                PASTELS[idx % PASTELS.length]
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#111111] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#111111]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#444444]">
                    <Clock className="h-3 w-3" /> {post.readingTime} min
                  </span>
                </div>

                <h2 className="mt-3.5 font-display text-lg font-bold leading-snug text-[#111111]">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#333333]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#111111]/15 pt-3 text-xs font-bold text-[#111111]">
                <span>{post.publishedAt}</span>
                <span className="inline-flex items-center gap-1">
                  Read guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="nb-press rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2 text-xs font-bold disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-3 text-xs font-bold text-[#111111]">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1))
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="nb-press rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-4 py-2 text-xs font-bold disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </motion.main>
  )
}
