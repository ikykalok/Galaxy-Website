import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Download,
  List,
  User,
} from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import type { ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import {
  type CompiledBlogPost,
  fetchBlogPost,
  prefetchBlogPost,
} from '../lib/blogCache'
import { applyPageSeo } from '../lib/seo'
import { getBlogPostSchemaGraph } from '../lib/schemas'
import { OSWindow } from '../components/OSWindow'
import { PixelNotebookIcon } from '../components/PixelIcons'

export function BlogPostPage({
  slug,
  latest,
  onNavigate,
}: {
  slug: string
  latest: ReleaseInfo
  onNavigate: (path: RoutePath) => void
}) {
  const [post, setPost] = useState<CompiledBlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const { notifyDownload } = useAppToast()

  useEffect(() => {
    let active = true

    fetchBlogPost(slug)
      .then((json) => {
        if (active) {
          setPost(json)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setNotFound(true)
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [slug])

  // Update SEO Head tags & JSON-LD structured data
  useEffect(() => {
    if (notFound) {
      applyPageSeo({
        title: 'Article Not Found | Galaxy Blog',
        description: 'That guide does not exist or may have moved.',
        path: `/blog/${slug}`,
        noindex: true,
      })
      return
    }
    if (!post) return
    applyPageSeo({
      title: `${post.title} | Galaxy Blog`,
      description: post.description,
      path: `/blog/${post.slug}`,
      ogType: 'article',
      jsonLd: getBlogPostSchemaGraph(post),
    })
  }, [post, notFound, slug])

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a')
    if (!anchor) return
    const href = anchor.getAttribute('href')
    if (href && href.startsWith('/blog/')) {
      e.preventDefault()
      onNavigate(href as RoutePath)
    }
  }

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-4xl px-4 pt-12 pb-16">
        <div className="h-80 animate-pulse rounded-[28px] border border-[#111111]/12/20 bg-white/70" />
      </main>
    )
  }

  if (notFound || !post) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 pt-12 pb-16 text-center">
        <div className="retro-plate bg-[#f1eadc] p-10">
          <h1 className="font-display text-[38px] uppercase leading-[46px] text-[#1b150d]">
            Article Not Found
          </h1>
          <p className="mt-2 text-[15px] leading-[25.5px] text-[#1b150d]">
            That guide doesn&apos;t exist or may have moved.
          </p>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/blog')
            }}
            className="retro-btn-primary mt-6 inline-flex h-11 items-center gap-2 px-6"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
            <span>BROWSE ALL GUIDES</span>
          </a>
        </div>
      </main>
    )
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22 }}
      className="mx-auto w-full max-w-5xl px-4 pt-10 pb-12"
    >
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="inline-flex flex-wrap items-center gap-1.5 border-2 border-[#1E1410] bg-[#FAF3E6] px-3 py-1.5 font-mono text-xs font-bold text-[#6B5649]"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="hover:text-[#1E1410]"
        >
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" />
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/blog')
          }}
          className="hover:text-[#1E1410]"
        >
          Blog
        </a>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-[#1E1410]">{post.title}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_270px]">
        {/* Main Article Card */}
        <OSWindow
          title={`GUIDE.MDX — ${post.category.toUpperCase()}`}
          badge={`${post.readingTime} MIN`}
          icon={<PixelNotebookIcon className="h-4 w-4" />}
          className="min-w-0"
          bodyClassName="p-6 sm:p-9"
        >
          <article>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] text-[#1E1410]">
              <span className="border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-0.5 font-pixel text-[10px] uppercase tracking-[0.04em] text-[#FFFBF2]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {post.readingTime} MIN READ
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> UPDATED {post.updatedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5" /> {post.author}
              </span>
            </div>

            <h1 className="mt-4 font-pixel text-[22px] uppercase leading-[1.3] text-[#1E1410] sm:text-[28px]">
              {post.title}
            </h1>

            <p className="mt-3 font-mono-os text-[14px] leading-[24px] text-[#6B5649]">
              {post.description}
            </p>

            <hr className="my-6 border-t-2 border-[#1E1410]" />

            {/* Compiled MDX Content */}
            <div
              onClick={handleContentClick}
              className="blog-prose"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2 border-t-2 border-[#1E1410]/20 pt-5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#1E1410] bg-[#FFFBF2] px-2.5 py-1 font-mono text-xs text-[#1E1410]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Download Galaxy CTA */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-2 border-[#1E1410] bg-[#FFFBF2] p-5 shadow-[3px_3px_0px_#1E1410] sm:flex-row sm:items-center">
              <div>
                <p className="font-pixel text-[15px] uppercase text-[#1E1410]">
                  TRY GALAXY ON ANDROID ({latest.version})
                </p>
                <p className="mt-1 font-mono-os text-[13px] text-[#6B5649]">
                  Free, ad-free, open-source gallery with local AI search &amp; vault.
                </p>
              </div>
              <a
                href={latest.downloadUrl}
                onClick={() => notifyDownload(latest)}
                className="os-btn-crimson inline-flex shrink-0 items-center gap-2 px-4 py-2.5"
              >
                <Download className="h-4 w-4" strokeWidth={2.5} />
                <span>DOWNLOAD APK</span>
              </a>
            </div>
          </article>
        </OSWindow>

        {/* Sidebar: TOC & Quick Back */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/blog')
            }}
            className="retro-btn-secondary flex h-11 w-full items-center justify-center gap-2 bg-white px-4"
          >
            <ArrowLeft className="h-4 w-4" /> ALL BLOG GUIDES
          </a>

          {post.toc.length > 0 && (
            <div className="retro-card p-5">
              <div className="flex items-center gap-2 font-display text-sm uppercase tracking-wide text-[#1b150d]">
                <List className="h-4 w-4" /> ON THIS PAGE
              </div>
              <ul className="mt-3 space-y-2 text-[13px] font-bold text-[#1b150d]">
                {post.toc.map((item) => (
                  <li
                    key={item.id}
                    className={item.level === 3 ? 'pl-3' : ''}
                  >
                    <a
                      href={`#${item.id}`}
                      className="block px-2 py-1 hover:bg-[#1b150d] hover:text-white"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Related Guides */}
      {post.related.length > 0 && (
        <section className="mt-12 border-t-2 border-[#1b150d] pt-8">
          <h2 className="font-display text-[28px] uppercase text-[#1b150d]">
            RELATED GUIDES
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {post.related.map((rel) => (
              <a
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                onMouseEnter={() => prefetchBlogPost(rel.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${rel.slug}`)
                }}
                className="retro-card flex flex-col justify-between p-4 text-left"
              >
                <div>
                  <span className="border border-[#1b150d] bg-white px-2 py-0.5 font-mono text-[10px] uppercase text-[#1b150d]">
                    {rel.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-[18px] uppercase leading-[23px] text-[#1b150d]">
                    {rel.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] font-bold text-[#1b150d]">
                  <span>{rel.readingTime} MIN</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#d8202a]" />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </motion.main>
  )
}
