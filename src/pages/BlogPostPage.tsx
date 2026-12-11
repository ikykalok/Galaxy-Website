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
      <main className="mx-auto w-full max-w-4xl px-5 pt-12 pb-16">
        <div className="h-80 animate-pulse rounded-3xl border border-[#2B3325]/12 bg-[#ECEFD9]/60" />
      </main>
    )
  }

  if (notFound || !post) {
    return (
      <main className="mx-auto w-full max-w-3xl px-5 pt-12 pb-16 text-center">
        <div className="rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-10">
          <h1 className="font-display text-3xl font-light text-[#2B3325]">
            Article Not Found
          </h1>
          <p className="mt-2 text-sm text-[#5F6D56]">
            That guide doesn&apos;t exist or may have moved.
          </p>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/blog')
            }}
            className="sage-press mt-6 inline-flex items-center gap-2 rounded-full bg-[#3F5036] px-6 py-3 text-sm font-medium text-[#F1F3E2] hover:bg-[#314029]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>Browse All Guides</span>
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
      className="mx-auto w-full max-w-5xl px-5 pt-10 pb-16 sm:px-8"
    >
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-[#5F6D56]"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="hover:text-[#2B3325]"
        >
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/blog')
          }}
          className="hover:text-[#2B3325]"
        >
          Blog
        </a>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span className="truncate font-medium text-[#2B3325]">{post.title}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-[1fr_270px]">
        {/* Main Article Card */}
        <article className="min-w-0 rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#2B3325]/25 bg-[#DCE0C3] px-3 py-1 text-xs font-medium text-[#2B3325]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#5F6D56]">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} /> {post.readingTime} min read
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#5F6D56]">
              <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} /> Updated {post.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#5F6D56]">
              <User className="h-3.5 w-3.5" strokeWidth={1.5} /> {post.author}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-light leading-tight tracking-[-0.025em] text-[#2B3325] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-[#5F6D56]">
            {post.description}
          </p>

          <hr className="my-7 border-t border-[#2B3325]/14" />

          {/* Compiled MDX Content */}
          <div
            onClick={handleContentClick}
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-9 flex flex-wrap gap-2 border-t border-[#2B3325]/14 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#2B3325]/20 bg-[#E5E8CE]/70 px-3 py-1 text-xs text-[#2B3325]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Download Galaxy CTA */}
          <div className="mt-9 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#3F5036]/25 bg-[#DCE0C3] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-medium text-[#2B3325]">
                {latest.hasApk
                  ? `Try Galaxy on Android (${latest.version})`
                  : 'Try Galaxy on Android'}
              </p>
              <p className="mt-0.5 text-xs text-[#5F6D56]">
                Free, ad-free, open-source gallery with local AI search &amp; vault.
              </p>
            </div>
            <a
              href={latest.downloadUrl}
              target={latest.hasApk ? undefined : '_blank'}
              rel={latest.hasApk ? undefined : 'noreferrer'}
              onClick={() => notifyDownload(latest)}
              className="sage-press inline-flex shrink-0 items-center gap-2 rounded-full bg-[#3F5036] px-5 py-2.5 text-xs font-medium text-[#F1F3E2] hover:bg-[#314029]"
            >
              <Download className="h-4 w-4" strokeWidth={1.6} />
              <span>{latest.hasApk ? 'Download APK' : 'APK Coming Soon'}</span>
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
            className="sage-press flex w-full items-center justify-center gap-2 rounded-full border border-[#2B3325]/30 bg-[#ECEFD9] px-4 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            <span>All Blog Guides</span>
          </a>

          {post.toc.length > 0 && (
            <div className="rounded-2xl border border-[#2B3325]/16 bg-[#ECEFD9] p-5">
              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5F6D56]">
                <List className="h-3.5 w-3.5" strokeWidth={1.5} /> On This Page
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-[#5F6D56]">
                {post.toc.map((item) => (
                  <li
                    key={item.id}
                    className={item.level === 3 ? 'pl-3' : ''}
                  >
                    <a
                      href={`#${item.id}`}
                      className="block rounded-lg px-2 py-1 transition-colors hover:bg-[#DCE0C3] hover:text-[#2B3325]"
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
        <section className="mt-14">
          <h2 className="font-display text-2xl font-light tracking-[-0.02em] text-[#2B3325]">
            Related Guides
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {post.related.map((rel) => (
              <a
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                onMouseEnter={() => prefetchBlogPost(rel.slug)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/blog/${rel.slug}`)
                }}
                className="sage-card-lift flex flex-col justify-between rounded-2xl border border-[#2B3325]/14 bg-[#ECEFD9] p-4 text-left"
              >
                <div>
                  <span className="rounded-full border border-[#2B3325]/20 bg-[#E5E8CE]/80 px-2.5 py-0.5 text-[10px] font-medium text-[#2B3325]">
                    {rel.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-sm font-medium leading-snug text-[#2B3325]">
                    {rel.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-[#5F6D56]">
                  <span>{rel.readingTime} min</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#3F5036]" strokeWidth={1.6} />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </motion.main>
  )
}
