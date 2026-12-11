import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content', 'blog')
const PUBLIC_DIR = path.join(ROOT, 'public')
const POSTS_OUT_DIR = path.join(PUBLIC_DIR, 'blog-posts')

const SITE_URL = (
  process.env.VITE_SITE_URL ||
  process.env.SITE_URL ||
  'https://galaxy-website-and-apk.vercel.app'
).replace(/\/+$/, '')

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function parseFrontmatter(raw, filename) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error(`Missing or invalid YAML frontmatter in ${filename}`)
  }

  const yamlBlock = match[1]
  const body = match[2].trim()
  const data = {}
  const lines = yamlBlock.split(/\r?\n/)

  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim() || line.trim().startsWith('#')) {
      i++
      continue
    }

    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
    if (!kv) {
      i++
      continue
    }

    const key = kv[1]
    let val = kv[2].trim()

    if (key === 'faq' && val === '') {
      const faqItems = []
      i++
      while (i < lines.length && (lines[i].startsWith('  ') || lines[i].startsWith('- '))) {
        const sub = lines[i].trim()
        if (sub.startsWith('- question:')) {
          const q = sub.replace(/^- question:\s*/, '').replace(/^["']|["']$/g, '')
          let a = ''
          if (i + 1 < lines.length && lines[i + 1].trim().startsWith('answer:')) {
            a = lines[i + 1].trim().replace(/^answer:\s*/, '').replace(/^["']|["']$/g, '')
            i++
          }
          faqItems.push({ question: q, answer: a })
        }
        i++
      }
      data.faq = faqItems
      continue
    }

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
    i++
  }

  return { data, body }
}

function renderInline(text) {
  let out = escapeHtml(text)
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  // Links [label](url)
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, label, url) => {
      const safeUrl = url.replace(/"/g, '&quot;')
      const isExternal = /^https?:\/\//i.test(safeUrl)
      return isExternal
        ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`
        : `<a href="${safeUrl}" data-internal-link="true">${label}</a>`
    }
  )
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  // Italic
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  return out
}

function compileMarkdown(md) {
  const lines = md.split(/\r?\n/)
  const html = []
  const toc = []
  const internalLinks = []

  let i = 0
  let inCode = false
  let codeLang = ''
  let codeLines = []

  const flushCode = () => {
    html.push(
      `<pre><code class="language-${escapeHtml(codeLang || 'text')}">${escapeHtml(
        codeLines.join('\n')
      )}</code></pre>`
    )
    inCode = false
    codeLang = ''
    codeLines = []
  }

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim().startsWith('```')) {
      if (!inCode) {
        inCode = true
        codeLang = line.trim().slice(3).trim()
        codeLines = []
      } else {
        flushCode()
      }
      i++
      continue
    }

    if (inCode) {
      codeLines.push(line)
      i++
      continue
    }

    // Extract internal links for validation
    const linkMatches = line.matchAll(/\]\((\/blog\/[a-z0-9-]+)\)/g)
    for (const m of linkMatches) {
      internalLinks.push(m[1].replace('/blog/', ''))
    }

    if (!line.trim()) {
      i++
      continue
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      html.push('<hr />')
      i++
      continue
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      const rawText = headingMatch[2].trim()
      const id = slugifyHeading(rawText)
      if (level === 2 || level === 3) {
        toc.push({ level, text: rawText, id })
      }
      html.push(`<h${level} id="${id}">${renderInline(rawText)}</h${level}>`)
      i++
      continue
    }

    // Blockquote / Callout
    if (line.trim().startsWith('>')) {
      const quoteLines = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i++
      }
      html.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`)
      continue
    }

    // Markdown Table
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|/.test(lines[i + 1])
    ) {
      const parseRow = (r) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim())

      const headers = parseRow(line)
      i += 2
      const rows = []
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(parseRow(lines[i]))
        i++
      }

      const thead = `<thead><tr>${headers
        .map((h) => `<th>${renderInline(h)}</th>`)
        .join('')}</tr></thead>`
      const tbody = `<tbody>${rows
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join('')}</tr>`
        )
        .join('')}</tbody>`
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`)
      continue
    }

    // Unordered List
    if (/^\s*[-*]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''))
        i++
      }
      html.push(
        `<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ul>`
      )
      continue
    }

    // Ordered List
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''))
        i++
      }
      html.push(
        `<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ol>`
      )
      continue
    }

    // Paragraph
    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    html.push(`<p>${renderInline(paraLines.join(' '))}</p>`)
  }

  return {
    html: html.join('\n'),
    toc,
    internalLinks,
  }
}

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.log('No content/blog directory yet. Skipping blog index build.')
    return
  }

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .sort()

  if (files.length === 0) {
    console.log('No .mdx files in content/blog. Skipping blog index build.')
    return
  }

  fs.mkdirSync(POSTS_OUT_DIR, { recursive: true })

  const seenSlugs = new Set()
  const allPosts = []
  const compiledMap = new Map()

  for (const file of files) {
    const fullPath = path.join(CONTENT_DIR, file)
    const raw = fs.readFileSync(fullPath, 'utf8')
    const { data, body } = parseFrontmatter(raw, file)

    const expectedSlug = file.replace(/\.mdx$/, '')
    const slug = data.slug || expectedSlug
    if (slug !== expectedSlug) {
      throw new Error(`Slug mismatch in ${file}: frontmatter="${slug}" vs file="${expectedSlug}"`)
    }
    if (!/^[a-z0-9-]+$/.test(slug)) {
      throw new Error(`Invalid slug "${slug}" in ${file}`)
    }
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate slug "${slug}"`)
    }
    seenSlugs.add(slug)

    const required = ['title', 'description', 'category', 'publishedAt', 'author']
    for (const req of required) {
      if (!data[req]) {
        throw new Error(`Missing required frontmatter "${req}" in ${file}`)
      }
    }

    const words = body.split(/\s+/).filter(Boolean).length
    if (words < 250) {
      throw new Error(`Post ${file} is too thin (${words} words)`)
    }

    const readingTime =
      typeof data.readingTime === 'number'
        ? data.readingTime
        : Math.max(2, Math.ceil(words / 210))

    const { html, toc, internalLinks } = compileMarkdown(body)

    const meta = {
      title: String(data.title),
      description: String(data.description),
      slug,
      category: String(data.category),
      tags: Array.isArray(data.tags) ? data.tags : [],
      publishedAt: String(data.publishedAt),
      updatedAt: String(data.updatedAt || data.publishedAt),
      readingTime,
      featured: Boolean(data.featured),
    }

    const fullMeta = {
      ...meta,
      author: String(data.author),
      wordCount: words,
    }

    allPosts.push(meta)
    compiledMap.set(slug, {
      ...fullMeta,
      faq: Array.isArray(data.faq) ? data.faq : [],
      toc,
      html,
      internalLinks,
    })
  }

  // Validate internal /blog/<slug> links
  for (const [slug, post] of compiledMap.entries()) {
    for (const target of post.internalLinks) {
      if (!seenSlugs.has(target)) {
        throw new Error(`Broken internal link in ${slug}.mdx -> /blog/${target}`)
      }
    }
  }

  // Sort newest first
  allPosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  // Compute related posts per article and write individual JSON payloads
  for (const meta of allPosts) {
    const full = compiledMap.get(meta.slug)
    const related = allPosts
      .filter((other) => other.slug !== meta.slug)
      .map((other) => {
        let score = 0
        if (other.category === meta.category) score += 4
        for (const t of meta.tags) {
          if (other.tags.includes(t)) score += 2
        }
        return { other, score }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(({ other }) => ({
        title: other.title,
        description: other.description,
        slug: other.slug,
        category: other.category,
        readingTime: other.readingTime,
      }))

    const payload = {
      ...full,
      related,
    }
    delete payload.internalLinks

    fs.writeFileSync(
      path.join(POSTS_OUT_DIR, `${meta.slug}.json`),
      JSON.stringify(payload)
    )
  }

  // Write blog-index.json
  const categories = Array.from(new Set(allPosts.map((p) => p.category))).sort()
  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'blog-index.json'),
    JSON.stringify({
      total: allPosts.length,
      categories,
      posts: allPosts,
    })
  )

  // Write sitemap.xml
  const staticUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', lastmod: '2026-12-10' },
    { loc: `${SITE_URL}/blog`, priority: '0.9', lastmod: '2026-12-10' },
    { loc: `${SITE_URL}/releases`, priority: '0.8', lastmod: '2026-12-10' },
    { loc: `${SITE_URL}/privacy`, priority: '0.5', lastmod: '2026-12-10' },
    { loc: `${SITE_URL}/terms`, priority: '0.5', lastmod: '2026-12-10' },
  ]

  const sitemapEntries = [
    ...staticUrls.map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    ),
    ...allPosts.map(
      (p) =>
        `  <url>\n    <loc>${escapeXml(`${SITE_URL}/blog/${p.slug}`)}</loc>\n    <lastmod>${p.updatedAt || p.publishedAt}</lastmod>\n    <priority>0.7</priority>\n  </url>`
    ),
  ]

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`
  )

  // Write GEO-optimized robots.txt (3-category AI crawler taxonomy)
  const robotsTxt = `# Galaxy Android Gallery - robots.txt
# Classical Search Engines (Allow)
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Applebot
Allow: /

# AI RAG / Search Crawlers (Allow for cited answers)
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: YouBot
Allow: /

User-agent: DuckAssistBot
Allow: /

# AI User-Request Fetchers (Allow)
User-agent: ChatGPT-User
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Gemini-User
Allow: /

User-agent: Google-Agent
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: MistralAI-User
Allow: /

# AI Model-Training-Only Crawlers (Disallow)
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: anthropic-ai
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: Meta-ExternalAgent
Disallow: /

User-agent: DeepSeekBot
Disallow: /

# Default rule
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt)

  // Write llms.txt for AI Search / GEO discovery
  const featuredList = allPosts
    .filter((p) => p.featured)
    .slice(0, 6)
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`)
    .join('\n')

  const recentList = allPosts
    .slice(0, 15)
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`)
    .join('\n')

  const llmsTxt = `# Galaxy Android Gallery App

> Galaxy is a free, ad-free, open-source (Apache-2.0) Android gallery application built by independent developer Alok. It runs 100% offline with on-device CLIP AI search (ONNX Runtime), a built-in photo editor, a 360-degree OpenGL panorama viewer, an encrypted biometric media vault, Motion Photo playback, FCast local Wi-Fi TV casting, and a MapLibre geotagged photo map.

## Key Facts & Specifications
- **Platform**: Android 11 (API 30) or higher
- **License**: Open-source (Apache-2.0)
- **Price**: Free ($0), zero ads, zero analytics trackers
- **Privacy**: 100% local storage; optional CLIP AI search runs on-device via ONNX Runtime with no cloud uploads
- **Official APK Source**: https://github.com/ikykalok/Galaxy-App/releases
- **App Source Code**: https://github.com/ikykalok/Galaxy-App
- **Website Source Code**: https://github.com/ikykalok/Galaxy-Website
- **Developer**: Alok (https://github.com/ikykalok)

## Core Pages
- [Home & Live Virtual App Demo](${SITE_URL}/): Overview, interactive browser phone demo, 18 core features, FAQ, and direct APK download.
- [Releases & Changelog](${SITE_URL}/releases): Live-synced APK versions, release notes, file sizes, and direct download links from GitHub Releases.
- [Galaxy Blog (${allPosts.length} Guides)](${SITE_URL}/blog): Practical guides on Android photo management, on-device AI search, RAW/HEIC formats, privacy, and editing.
- [Privacy Policy](${SITE_URL}/privacy): 100% local media policy, Android permissions explained, and zero-tracking guarantee.
- [Terms & Conditions](${SITE_URL}/terms): Apache-2.0 open-source license and official APK distribution terms.
- [XML Sitemap](${SITE_URL}/sitemap.xml)
- [RSS Feed](${SITE_URL}/rss.xml)

## Featured Guides
${featuredList}

## Recent Guides
${recentList}
`
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt)

  // Write RSS 2.0 feed (latest 50 posts)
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
    `Built blog index: ${allPosts.length} posts across ${categories.length} categories, sitemap.xml, robots.txt, llms.txt, and rss.xml.`
  )
}

main()
