import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  Download,
  List,
  Plus,
} from 'lucide-react'
import { getPostBySlug, getRelatedPosts } from '../lib/blog'
import type { RoutePath } from '../components/Navbar'
import type { ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import {
  MarkdownRenderer,
  extractHeadings,
} from '../components/MarkdownRenderer'

export function BlogPostPage({
  slug,
  latest,
  onNavigate,
}: {
  slug: string
  latest: ReleaseInfo
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  const post = getPostBySlug(slug)
  const { notifyDownload } = useAppToast()
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [mobileTocOpen, setMobileTocOpen] = useState(false)

  const headings = useMemo(
    () => (post ? extractHeadings(post.content) : []),
    [post]
  )
  const related = useMemo(() => (post ? getRelatedPosts(post, 3) : []), [post])

  useEffect(() => {
    if (!post) return
    document.title = `${post.metaTitle} | Galaxy`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', post.metaDescription)
    }
    return () => {
      document.title = 'Galaxy — Fast, Private, Ad-Free Android Gallery App'
    }
  }, [post])

  if (!post) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 py-16 text-center">
        <div className="rounded-[26px] border-[1.5px] border-[#111111] bg-white p-8">
          <h1 className="font-display text-2xl font-bold text-[#111111]">
            Article not found
          </h1>
          <p className="mt-2 text-sm font-medium text-[#555555]">
            The guide you requested does not exist or may have moved.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="nb-press mt-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-5 py-2.5 font-display text-xs font-bold text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </button>
        </div>
      </main>
    )
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          '@type': 'Person',
          name: post.author.name,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://galaxy-gallery.vercel.app/blog/${post.slug}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://galaxy-gallery.vercel.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: 'https://galaxy-gallery.vercel.app/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `https://galaxy-gallery.vercel.app/blog/${post.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="mx-auto w-full max-w-6xl px-4 pt-8 pb-14"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#555555]"
      >
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="hover:text-[#111111]"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="hover:text-[#111111]"
        >
          Blog
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-[#111111]">{post.category}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        {/* Main Article Column */}
        <article className="min-w-0 rounded-[28px] border-[1.5px] border-[#111111] bg-[#FFFDF7] p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border-[1.5px] border-[#111111] bg-[#E5D9FF] px-3 py-0.5 text-xs font-bold text-[#111111]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555]">
              <Calendar className="h-3.5 w-3.5" /> {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555]">
              <Clock className="h-3.5 w-3.5" /> {post.readingTime} min read
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#111111] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-3 text-base font-medium leading-relaxed text-[#444444]">
            {post.excerpt}
          </p>

          <div className="mt-5 flex items-center gap-2.5 border-b border-[#111111]/15 pb-5">
            <img
              src="/galaxy-logo.jpg"
              alt={post.coverAlt}
              className="h-9 w-9 rounded-xl border-[1.5px] border-[#111111] object-cover"
            />
            <div>
              <p className="font-display text-xs font-bold text-[#111111]">
                {post.author.name}
              </p>
              <p className="text-[11px] font-medium text-[#555555]">
                {post.author.role}
              </p>
            </div>
          </div>

          {/* Mobile Collapsible TOC */}
          {headings.length > 0 && (
            <div className="mt-5 rounded-2xl border-[1.5px] border-[#111111] bg-white p-3.5 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTocOpen((o) => !o)}
                className="flex w-full items-center justify-between text-xs font-bold text-[#111111]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <List className="h-4 w-4" /> Table of Contents
                </span>
                <span>{mobileTocOpen ? 'Hide' : 'Show'}</span>
              </button>
              {mobileTocOpen && (
                <ul className="mt-3 space-y-1.5 border-t border-[#111111]/15 pt-2.5 text-xs">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? 'pl-3' : ''}>
                      <a
                        href={`#${h.id}`}
                        className="font-semibold text-[#444444] hover:text-[#111111]"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Article Body */}
          <div className="mt-6">
            <MarkdownRenderer content={post.content} onNavigate={onNavigate} />
          </div>

          {/* Interactive FAQ Accordion */}
          <section className="mt-12 border-t border-[#111111]/15 pt-8">
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {post.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={idx}
                    className={`overflow-hidden rounded-2xl border-[1.5px] border-[#111111] ${
                      isOpen ? 'bg-[#FFF3B0]' : 'bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                    >
                      <span className="font-display text-sm font-bold text-[#111111] sm:text-base">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.18 }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#111111] bg-white"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-[#111111]/15 px-4 pb-4 pt-3 text-sm font-medium leading-relaxed text-[#222222]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Compact Download Galaxy Banner */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border-[1.5px] border-[#111111] bg-[#E5D9FF] p-5 sm:flex-row">
            <div>
              <p className="font-display text-base font-bold text-[#111111]">
                Try Galaxy on Android
              </p>
              <p className="text-xs font-medium text-[#333333]">
                Fast, ad-free gallery with on-device AI search & encrypted vault.
              </p>
            </div>
            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="nb-press inline-flex shrink-0 items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-5 py-2.5 font-display text-xs font-bold text-[#111111]"
            >
              <Download className="h-3.5 w-3.5" />
              Download {latest.version}
            </a>
          </div>
        </article>

        {/* Sticky Desktop Sidebar TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            {headings.length > 0 && (
              <div className="rounded-[22px] border-[1.5px] border-[#111111] bg-white p-5">
                <p className="font-display text-xs font-bold uppercase tracking-wider text-[#111111]">
                  On this page
                </p>
                <ul className="mt-3 space-y-2 text-xs">
                  {headings.map((h) => (
                    <li key={h.id} className={h.level === 3 ? 'pl-3' : ''}>
                      <a
                        href={`#${h.id}`}
                        className="font-semibold text-[#555555] transition-colors hover:text-[#111111]"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="nb-press flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white py-2.5 font-display text-xs font-bold text-[#111111]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Guides
            </button>
          </div>
        </aside>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#111111]">
            Related Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/blog/${rel.slug}` as RoutePath)}
                className="nb-card-lift rounded-[20px] border-[1.5px] border-[#111111] bg-white p-4 text-left"
              >
                <span className="rounded-full border border-[#111111] bg-[#FFF3B0] px-2.5 py-0.5 text-[10px] font-bold">
                  {rel.category}
                </span>
                <p className="mt-2.5 font-display text-sm font-bold text-[#111111]">
                  {rel.title}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}
    </motion.main>
  )
}
