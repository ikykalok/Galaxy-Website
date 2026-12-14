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
        <div className="h-80 animate-pulse rounded-[28px] border-[1.5px] border-[#111111]/20 bg-white/70" />
      </main>
    )
  }

  if (notFound || !post) {
    return (
      <main className="mx-auto w-full max-w-3xl px-4 pt-12 pb-16 text-center">
        <div className="lg-glass-strong rounded-[28px] p-10">
          <h1 className="font-display text-3xl font-bold text-[#0F172A]">
            Article Not Found
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            That guide doesn&apos;t exist or may have moved.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="nb-press lg-btn-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" /> Browse All Guides
          </button>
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
        className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#475569]"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="hover:text-[#0F172A]"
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
          className="hover:text-[#0F172A]"
        >
          Blog
        </a>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-[#0F172A]">{post.title}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_270px]">
        {/* Main Article Card */}
        <article className="lg-glass-strong min-w-0 rounded-[28px] p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/80 bg-[#E0E7FF]/80 px-3 py-1 text-xs font-semibold text-[#3B82F6]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
              <Clock className="h-3.5 w-3.5" /> {post.readingTime} min read
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
              <Calendar className="h-3.5 w-3.5" /> Updated {post.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569]">
              <User className="h-3.5 w-3.5" /> {post.author}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#0F172A] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-3 text-base font-medium leading-relaxed text-[#334155]">
            {post.description}
          </p>

          <hr className="my-6 border-t border-white/60" />

          {/* Compiled MDX Content */}
          <div
            onClick={handleContentClick}
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2 border-t border-white/60 pt-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/80 bg-white/75 px-3 py-1 text-xs font-semibold text-[#334155]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Download Galaxy CTA */}
          <div className="lg-glass mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-bold text-[#0F172A]">
                Try Galaxy on Android ({latest.version})
              </p>
              <p className="text-xs font-medium text-[#475569]">
                Free, ad-free, open-source gallery with local AI search &amp; vault.
              </p>
            </div>
            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="nb-press lg-btn-primary inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-semibold"
            >
              <Download className="h-4 w-4" strokeWidth={2.25} />
              Download APK
            </a>
          </div>
        </article>

        {/* Sidebar: TOC & Quick Back */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/blog')
            }}
            className="nb-press lg-btn-glass flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 font-display text-xs font-semibold"
          >
            <ArrowLeft className="h-4 w-4" /> All Blog Guides
          </a>

          {post.toc.length > 0 && (
            <div className="lg-glass-strong rounded-3xl p-5">
              <div className="flex items-center gap-2 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                <List className="h-4 w-4" /> On This Page
              </div>
              <ul className="mt-3 space-y-1.5 text-xs font-medium text-[#475569]">
                {post.toc.map((item) => (
                  <li
                    key={item.id}
                    className={item.level === 3 ? 'pl-3' : ''}
                  >
                    <a
                      href={`#${item.id}`}
                      className="block rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white/80 hover:text-[#2563EB]"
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
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Related Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {post.related.map((rel) => (
              <a
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                onMouseEnter={() => prefetchBlogPost(rel.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${rel.slug}`)
                }}
                className="lg-glass-strong nb-card-lift flex flex-col justify-between rounded-3xl p-4 text-left"
              >
                <div>
                  <span className="rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-semibold text-[#0369A1]">
                    {rel.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-[#0F172A]">
                    {rel.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-[#475569]">
                  <span>{rel.readingTime} min</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </motion.main>
  )
}
