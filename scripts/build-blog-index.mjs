import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content', 'blog')
const PUBLIC_DIR = path.join(ROOT, 'public')
const PAGES_OUT_DIR = path.join(PUBLIC_DIR, 'blog-pages')
const SITEMAPS_OUT_DIR = path.join(PUBLIC_DIR, 'sitemaps')

const PER_PAGE = 36
const URLS_PER_SITEMAP = 5000

const SITE_URL = (
  process.env.VITE_SITE_URL ||
  process.env.SITE_URL ||
  'https://galaxy-website-and-apk.vercel.app'
).replace(/\/+$/, '')

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function parseFrontmatterFast(raw, filename) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error(`Missing or invalid YAML frontmatter in ${filename}`)
  }

  const yamlBlock = match[1]
  const body = match[2]
  const data = {}
  const lines = yamlBlock.split(/\r?\n/)

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!line.trim() || line.startsWith(' ') || line.startsWith('-')) continue
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!kv) continue
    const key = kv[1]
    const val = kv[2].trim()
    if (key === 'faq') continue

    if (val.startsWith('[') && val.endsWith(']')) {
      const inner = val.slice(1, -1).trim()
      data[key] = inner
        ? inner.split(',').map((s) => s.trim().replace(/^["']|["']$/g, ''))
        : []
    } else if (val === 'true' || val === 'false') {
      data[key] = val === 'true'
    } else if (/^\d+$/.test(val)) {
      data[key] = Number(val)
    } else {
      data[key] = val.replace(/^["']|["']$/g, '')
    }
  }

  return { data, body }
}

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.log('No content/blog directory. Skipping.')
    return
  }

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .sort()

  if (files.length === 0) {
    console.log('No .mdx files in content/blog. Skipping.')
    return
  }

  // Clean old single-post JSON duplicates if present
  const oldPostsDir = path.join(PUBLIC_DIR, 'blog-posts')
  if (fs.existsSync(oldPostsDir)) {
    fs.rmSync(oldPostsDir, { recursive: true, force: true })
  }

  fs.rmSync(PAGES_OUT_DIR, { recursive: true, force: true })
  fs.mkdirSync(PAGES_OUT_DIR, { recursive: true })
  fs.rmSync(SITEMAPS_OUT_DIR, { recursive: true, force: true })
  fs.mkdirSync(SITEMAPS_OUT_DIR, { recursive: true })

  const seenSlugs = new Set()
  const allPosts = []

  for (const file of files) {
    const fullPath = path.join(CONTENT_DIR, file)
    const raw = fs.readFileSync(fullPath, 'utf8')
    const { data, body } = parseFrontmatterFast(raw, file)

    const expectedSlug = file.replace(/\.mdx$/, '')
    const slug = data.slug || expectedSlug
    if (slug !== expectedSlug) {
      throw new Error(`Slug mismatch in ${file}: "${slug}" vs "${expectedSlug}"`)
    }
    if (!/^[a-z0-9-]+$/.test(slug)) {
      throw new Error(`Invalid slug "${slug}" in ${file}`)
    }
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate slug "${slug}"`)
    }
    seenSlugs.add(slug)

    const words = body.split(/\s+/).filter(Boolean).length
    const readingTime =
      typeof data.readingTime === 'number'
        ? data.readingTime
        : Math.max(2, Math.ceil(words / 210))

    allPosts.push({
      title: String(data.title || slug),
      description: String(data.description || ''),
      slug,
      category: String(data.category || 'Galaxy Guides'),
      tags: Array.isArray(data.tags) ? data.tags : [],
      publishedAt: String(data.publishedAt || '2026-12-06'),
      updatedAt: String(data.updatedAt || data.publishedAt || '2026-12-06'),
      readingTime,
      featured: Boolean(data.featured),
      wordCount: words,
    })
  }

  allPosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  const categoryCounts = {}
  for (const p of allPosts) {
    categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1
  }
  const categories = Object.keys(categoryCounts).sort()

  const totalPages = Math.max(1, Math.ceil(allPosts.length / PER_PAGE))
  for (let p = 1; p <= totalPages; p++) {
    const slice = allPosts.slice((p - 1) * PER_PAGE, p * PER_PAGE)
    fs.writeFileSync(
      path.join(PAGES_OUT_DIR, `page-${p}.json`),
      JSON.stringify(slice)
    )
  }

  const featured = allPosts.filter((p) => p.featured).slice(0, 6)

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'blog-meta.json'),
    JSON.stringify({
      total: allPosts.length,
      perPage: PER_PAGE,
      totalPages,
      categories,
      categoryCounts,
      featured,
    })
  )

  // Compact search index: [slug, title, category, readingTime, publishedAt, description]
  const compactSearch = allPosts.map((p) => [
    p.slug,
    p.title,
    p.category,
    p.readingTime,
    p.publishedAt,
    p.description,
  ])
  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'blog-search.json'),
    JSON.stringify(compactSearch)
  )

  // Sitemap Index + Chunked Sitemaps (5,000 URLs max per file)
  const staticUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/blog`, priority: '0.9', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/releases`, priority: '0.8', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/privacy`, priority: '0.5', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/terms`, priority: '0.5', lastmod: '2026-12-06' },
  ]

  const mainSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${staticUrls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`
  fs.writeFileSync(path.join(SITEMAPS_OUT_DIR, 'sitemap-main.xml'), mainSitemapXml)

  const sitemapFiles = ['sitemaps/sitemap-main.xml']
  const totalSitemaps = Math.ceil(allPosts.length / URLS_PER_SITEMAP)
  for (let s = 1; s <= totalSitemaps; s++) {
    const chunk = allPosts.slice((s - 1) * URLS_PER_SITEMAP, s * URLS_PER_SITEMAP)
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${chunk
      .map(
        (p) =>
          `  <url>\n    <loc>${escapeXml(`${SITE_URL}/blog/${p.slug}`)}</loc>\n    <lastmod>${p.updatedAt}</lastmod>\n    <priority>0.7</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`
    const fileName = `sitemap-blog-${s}.xml`
    fs.writeFileSync(path.join(SITEMAPS_OUT_DIR, fileName), xml)
    sitemapFiles.push(`sitemaps/${fileName}`)
  }

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapFiles
    .map(
      (f) =>
        `  <sitemap>\n    <loc>${escapeXml(`${SITE_URL}/${f}`)}</loc>\n    <lastmod>2026-12-06</lastmod>\n  </sitemap>`
    )
    .join('\n')}\n</sitemapindex>\n`
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapIndexXml)

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  )

  const rssItems = allPosts
    .slice(0, 50)
    .map(
      (p) =>
        `    <item>\n      <title>${escapeXml(p.title)}</title>\n      <link>${escapeXml(`${SITE_URL}/blog/${p.slug}`)}</link>\n      <guid>${escapeXml(`${SITE_URL}/blog/${p.slug}`)}</guid>\n      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>\n      <description>${escapeXml(p.description)}</description>\n    </item>`
    )
    .join('\n')

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'rss.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Galaxy Blog — Android Gallery, Privacy &amp; Photography</title>\n    <link>${escapeXml(`${SITE_URL}/blog`)}</link>\n    <description>Practical guides on Android photo organization, on-device AI, media privacy, editing, and storage.</description>\n${rssItems}\n  </channel>\n</rss>\n`
  )

  console.log(
    `Indexed ${allPosts.length} posts (${totalPages} pages), ${sitemapFiles.length} sitemaps, robots.txt, and rss.xml.`
  )
}

main()
