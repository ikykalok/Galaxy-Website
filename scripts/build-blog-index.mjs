import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content', 'blog')
const PUBLIC_DIR = path.join(ROOT, 'public')
const POSTS_OUT_DIR = path.join(PUBLIC_DIR, 'blog-posts')
const INDEX_SHARDS_DIR = path.join(PUBLIC_DIR, 'blog-index')

const SITE_URL = (
  process.env.VITE_SITE_URL ||
  process.env.SITE_URL ||
  'https://galaxy-website-and-apk.vercel.app'
).replace(/\/+$/, '')

const SITEMAP_SHARD_SIZE = 5000
const INDEX_SHARD_SIZE = 240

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

    if ((key === 'faq' || key === 'faqs') && val === '') {
      const faqItems = []
      i++
      while (
        i < lines.length &&
        (lines[i].startsWith('  ') || lines[i].startsWith('- '))
      ) {
        const sub = lines[i].trim()
        if (sub.startsWith('- question:')) {
          const q = sub
            .replace(/^- question:\s*/, '')
            .replace(/^["']|["']$/g, '')
          let a = ''
          if (
            i + 1 < lines.length &&
            lines[i + 1].trim().startsWith('answer:')
          ) {
            a = lines[i + 1]
              .trim()
              .replace(/^answer:\s*/, '')
              .replace(/^["']|["']$/g, '')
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
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const safeUrl = url.replace(/"/g, '&quot;')
    const isExternal = /^https?:\/\//i.test(safeUrl)
    return isExternal
      ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`
      : `<a href="${safeUrl}" data-internal-link="true">${label}</a>`
  })
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  return out
}

const MDX_TAG_MAP = {
  KeyTakeaways: 'div class="mdx-box mdx-takeaways"',
  Timeline: 'div class="mdx-box mdx-timeline"',
  StepGuide: 'div class="mdx-box mdx-steps"',
  ProConCard: 'div class="mdx-box mdx-procon"',
  ComparisonTable: 'div class="mdx-box mdx-comparison"',
  AppCtaCard: 'div class="mdx-box mdx-cta"',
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

    const linkMatches = line.matchAll(/\]\((\/blog\/[a-z0-9-]+)\)/g)
    for (const m of linkMatches) {
      internalLinks.push(m[1].replace('/blog/', ''))
    }

    const trimmed = line.trim()
    if (!trimmed) {
      i++
      continue
    }

    // Handle custom MDX container tags cleanly
    const openCallout = trimmed.match(
      /^<Callout(?:\s+type=["']([a-z-]+)["'])?\s*>$/
    )
    if (openCallout) {
      const ctype = openCallout[1] || 'tip'
      html.push(`<div class="mdx-box mdx-callout mdx-callout-${ctype}">`)
      i++
      continue
    }
    if (trimmed === '</Callout>') {
      html.push('</div>')
      i++
      continue
    }

    const openGeneric = trimmed.match(
      /^<(KeyTakeaways|Timeline|StepGuide|ProConCard|ComparisonTable|AppCtaCard)\s*>$/
    )
    if (openGeneric) {
      html.push(`<${MDX_TAG_MAP[openGeneric[1]]}>`)
      i++
      continue
    }

    const closeGeneric = trimmed.match(
      /^<\/(KeyTakeaways|Timeline|StepGuide|ProConCard|ComparisonTable|AppCtaCard)>$/
    )
    if (closeGeneric) {
      html.push('</div>')
      i++
      continue
    }

    if (/^<(FaqAccordion|AppCtaCard)\s*\/>$/.test(trimmed)) {
      i++
      continue
    }

    if (/^---+$/.test(trimmed)) {
      html.push('<hr />')
      i++
      continue
    }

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

    if (trimmed.startsWith('>')) {
      const quoteLines = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i++
      }
      html.push(
        `<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`
      )
      continue
    }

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

    const paraLines = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('<') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    if (paraLines.length > 0) {
      html.push(`<p>${renderInline(paraLines.join(' '))}</p>`)
    }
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
  fs.mkdirSync(INDEX_SHARDS_DIR, { recursive: true })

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
      throw new Error(
        `Slug mismatch in ${file}: frontmatter="${slug}" vs file="${expectedSlug}"`
      )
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
      author: String(data.author),
      readingTime,
      featured: Boolean(data.featured),
      trending: Boolean(data.trending),
      wordCount: words,
    }

    allPosts.push(meta)
    compiledMap.set(slug, {
      ...meta,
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
        throw new Error(
          `Broken internal link in ${slug}.mdx -> /blog/${target}`
        )
      }
    }
  }

  // Sort newest first
  allPosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  // Write individual post JSON payloads with 6 related posts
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
      .slice(0, 6)
      .map(({ other }) => ({
        title: other.title,
        description: other.description,
        slug: other.slug,
        category: other.category,
        readingTime: other.readingTime,
      }))

    const payload = { ...full, related }
    delete payload.internalLinks

    fs.writeFileSync(
      path.join(POSTS_OUT_DIR, `${meta.slug}.json`),
      JSON.stringify(payload)
    )
  }

  const categories = Array.from(new Set(allPosts.map((p) => p.category))).sort()

  // Write chunked index shards for high-scale lookup + manifest
  const shardCount = Math.ceil(allPosts.length / INDEX_SHARD_SIZE)
  for (let s = 0; s < shardCount; s++) {
    const slice = allPosts.slice(
      s * INDEX_SHARD_SIZE,
      (s + 1) * INDEX_SHARD_SIZE
    )
    fs.writeFileSync(
      path.join(INDEX_SHARDS_DIR, `shard-${s}.json`),
      JSON.stringify({ shard: s, posts: slice })
    )
  }

  fs.writeFileSync(
    path.join(INDEX_SHARDS_DIR, 'manifest.json'),
    JSON.stringify({
      total: allPosts.length,
      shardSize: INDEX_SHARD_SIZE,
      shardCount,
      categories,
    })
  )

  // Keep unified blog-index.json for instant client search
  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'blog-index.json'),
    JSON.stringify({
      total: allPosts.length,
      categories,
      posts: allPosts,
    })
  )

  // Sharded Sitemaps (max 5,000 URLs per shard) + Sitemap Index at /sitemap.xml
  const allUrls = [
    { loc: `${SITE_URL}/`, priority: '1.0', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/blog`, priority: '0.9', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/releases`, priority: '0.8', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/privacy`, priority: '0.5', lastmod: '2026-12-06' },
    { loc: `${SITE_URL}/terms`, priority: '0.5', lastmod: '2026-12-06' },
    ...allPosts.map((p) => ({
      loc: `${SITE_URL}/blog/${p.slug}`,
      priority: '0.7',
      lastmod: p.updatedAt,
    })),
  ]

  const sitemapShards = Math.ceil(allUrls.length / SITEMAP_SHARD_SIZE)
  const indexEntries = []

  for (let i = 0; i < sitemapShards; i++) {
    const slice = allUrls.slice(
      i * SITEMAP_SHARD_SIZE,
      (i + 1) * SITEMAP_SHARD_SIZE
    )
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${slice
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n')}\n</urlset>\n`

    const shardName = `sitemap-${i}.xml`
    fs.writeFileSync(path.join(PUBLIC_DIR, shardName), xml)
    indexEntries.push(
      `  <sitemap>\n    <loc>${escapeXml(`${SITE_URL}/${shardName}`)}</loc>\n    <lastmod>2026-12-06</lastmod>\n  </sitemap>`
    )
  }

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries.join('\n')}\n</sitemapindex>\n`
  )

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
    `Built blog index: ${allPosts.length} posts (${shardCount} index shards, ${sitemapShards} sitemap shards), sitemap.xml index, robots.txt, and rss.xml.`
  )
}

main()
