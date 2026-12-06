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
import { parseMdxDocument, type ParsedMdxPost } from '../utils/mdxClient'

type CompactSearchRow = [string, string, string, number, string, string]

interface RelatedPost {
  title: string
  slug: string
  category: string
  readingTime: number
}

function upsertMeta(name: string, content: string, isProp = false) {
  const attr = isProp ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function BlogPostPage({
  slug,
  latest,
  onNavigate,
}: {
  slug: string
  latest: ReleaseInfo
  onNavigate: (path: RoutePath) => void
}) {
  const [post, setPost] = useState<ParsedMdxPost | null>(null)
  const [related, setRelated] = useState<RelatedPost[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const { notifyDownload } = useAppToast()

  useEffect(() => {
    let active = true

    fetch(`/content/blog/${slug}.mdx`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found')
        return res.text()
      })
      .then((raw) => {
        if (!active) return
        const parsed = parseMdxDocument(raw, slug)
        setPost(parsed)
        setLoading(false)

        // Load related posts from compact search index
        fetch('/blog-search.json')
          .then((r) => (r.ok ? r.json() : []))
          .then((rows: CompactSearchRow[]) => {
            if (!active) return
            const matches = rows
              .filter(([s, , cat]) => s !== slug && cat === parsed.category)
              .slice(0, 4)
              .map(([s, t, c, rt]) => ({
                slug: s,
                title: t,
                category: c,
                readingTime: rt,
              }))
            setRelated(matches)
          })
          .catch(() => {})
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

  useEffect(() => {
    if (!post) return
    document.title = `${post.title} | Galaxy Blog`
    upsertMeta('description', post.description)
    upsertMeta('og:title', post.title, true)
    upsertMeta('og:description', post.description, true)
    upsertMeta('og:type', 'article', true)

    const canonicalUrl = `${window.location.origin}/blog/${post.slug}`
    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', canonicalUrl)
  }, [post])

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a')
    if (!anchor) return
    const href = anchor.getAttribute('href')
    if (href && href.startsWith('/blog/')) {
      e.preventDefault()
      onNavigate(href as RoutePath)
    } else if (href === '/' || href === '/releases' || href === '/privacy' || href === '/terms') {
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
        <div className="rounded-[28px] border-[1.5px] border-[#111111] bg-white p-10">
          <h1 className="font-display text-3xl font-bold text-[#111111]">
            Article Not Found
          </h1>
          <p className="mt-2 text-sm text-[#444444]">
            That guide doesn&apos;t exist or may have moved.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="nb-press mt-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-6 py-3 font-display text-sm font-bold text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4" /> Browse All Guides
          </button>
        </div>
      </main>
    )
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const jsonLdGraph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        '@type': 'Person',
        name: post.author,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${origin}/blog/${post.slug}`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `${origin}/blog/${post.slug}`,
        },
      ],
    },
  ]

  if (post.faq?.length > 0) {
    jsonLdGraph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    })
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22 }}
      className="mx-auto w-full max-w-5xl px-4 pt-10 pb-12"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': jsonLdGraph,
          }),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[#555555]"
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
        <span className="truncate text-[#111111]">{post.title}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_270px]">
        <article className="min-w-0 rounded-[28px] border-[1.5px] border-[#111111] bg-[#FFFDF7] p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border-[1.5px] border-[#111111] bg-[#E5D9FF] px-3 py-1 text-xs font-bold text-[#111111]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555]">
              <Clock className="h-3.5 w-3.5" /> {post.readingTime} min read
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555]">
              <Calendar className="h-3.5 w-3.5" /> Updated {post.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555]">
              <User className="h-3.5 w-3.5" /> {post.author}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#111111] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-3 text-base font-medium leading-relaxed text-[#444444]">
            {post.description}
          </p>

          <hr className="my-6 border-t-[1.5px] border-[#111111]/15" />

          <div
            onClick={handleContentClick}
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2 border-t-[1.5px] border-[#111111]/15 pt-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border-[1.5px] border-[#111111] bg-white px-3 py-1 text-xs font-bold text-[#111111]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[22px] border-[1.5px] border-[#111111] bg-[#FFE566] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-bold text-[#111111]">
                Try Galaxy on Android ({latest.version})
              </p>
              <p className="text-xs font-medium text-[#222222]">
                Free, ad-free, open-source gallery with local AI search &amp; vault.
              </p>
            </div>
            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="nb-press inline-flex shrink-0 items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white px-5 py-2.5 font-display text-xs font-bold text-[#111111]"
            >
              <Download className="h-4 w-4" strokeWidth={2.5} />
              Download APK
            </a>
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="nb-press flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2.5 font-display text-xs font-bold text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4" /> All Blog Guides
          </button>

          {post.toc.length > 0 && (
            <div className="rounded-[22px] border-[1.5px] border-[#111111] bg-white p-5">
              <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wide text-[#111111]">
                <List className="h-4 w-4" /> On This Page
              </div>
              <ul className="mt-3 space-y-2 text-xs font-medium text-[#444444]">
                {post.toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? 'pl-3' : ''}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded-lg px-2 py-1 hover:bg-[#FFF3B0] hover:text-[#111111]"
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

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#111111]">
            Related Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(`/blog/${rel.slug}`)}
                className="nb-card-lift flex flex-col justify-between rounded-[20px] border-[1.5px] border-[#111111] bg-white p-4 text-left"
              >
                <div>
                  <span className="rounded-full border-[1.5px] border-[#111111] bg-[#D6EEFF] px-2.5 py-0.5 text-[10px] font-bold">
                    {rel.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-[#111111]">
                    {rel.title}
                  </h3>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-[#444444]">
                  <span>{rel.readingTime} min</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#111111]" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </motion.main>
  )
}
