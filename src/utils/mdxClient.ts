export interface TocItem {
  level: number
  text: string
  id: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ParsedMdxPost {
  title: string
  description: string
  slug: string
  category: string
  tags: string[]
  publishedAt: string
  updatedAt: string
  author: string
  readingTime: number
  featured: boolean
  faq: FaqItem[]
  toc: TocItem[]
  html: string
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function renderInline(text: string): string {
  let out = escapeHtml(text)
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_, label: string, url: string) => {
      const safeUrl = url.replace(/"/g, '&quot;')
      const isExternal = /^https?:\/\//i.test(safeUrl)
      return isExternal
        ? `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`
        : `<a href="${safeUrl}" data-internal-link="true">${label}</a>`
    }
  )
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  return out
}

export function parseMdxDocument(raw: string, fallbackSlug: string): ParsedMdxPost {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    throw new Error('Invalid MDX frontmatter')
  }

  const yamlBlock = match[1]
  const body = match[2].trim()
  const data: Record<string, unknown> = {}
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
    const val = kv[2].trim()

    if (key === 'faq' && val === '') {
      const faqItems: FaqItem[] = []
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

  const mdLines = body.split(/\r?\n/)
  const html: string[] = []
  const toc: TocItem[] = []
  let idx = 0
  let inCode = false
  let codeLang = ''
  let codeLines: string[] = []

  while (idx < mdLines.length) {
    const line = mdLines[idx]
    if (line.trim().startsWith('```')) {
      if (!inCode) {
        inCode = true
        codeLang = line.trim().slice(3).trim()
        codeLines = []
      } else {
        html.push(
          `<pre><code class="language-${escapeHtml(codeLang || 'text')}">${escapeHtml(
            codeLines.join('\n')
          )}</code></pre>`
        )
        inCode = false
        codeLang = ''
        codeLines = []
      }
      idx++
      continue
    }
    if (inCode) {
      codeLines.push(line)
      idx++
      continue
    }
    if (!line.trim()) {
      idx++
      continue
    }
    if (/^---+$/.test(line.trim())) {
      html.push('<hr />')
      idx++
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
      idx++
      continue
    }
    if (line.trim().startsWith('>')) {
      const quoteLines: string[] = []
      while (idx < mdLines.length && mdLines[idx].trim().startsWith('>')) {
        quoteLines.push(mdLines[idx].trim().replace(/^>\s?/, ''))
        idx++
      }
      html.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`)
      continue
    }
    if (
      line.includes('|') &&
      idx + 1 < mdLines.length &&
      /^\s*\|?[\s:-]+\|/.test(mdLines[idx + 1])
    ) {
      const parseRow = (r: string) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim())
      const headers = parseRow(line)
      idx += 2
      const rows: string[][] = []
      while (idx < mdLines.length && mdLines[idx].includes('|') && mdLines[idx].trim()) {
        rows.push(parseRow(mdLines[idx]))
        idx++
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`
      const tbody = `<tbody>${rows
        .map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`)
      continue
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = []
      while (idx < mdLines.length && /^\s*[-*]\s+/.test(mdLines[idx])) {
        items.push(mdLines[idx].trim().replace(/^[-*]\s+/, ''))
        idx++
      }
      html.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ul>`)
      continue
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (idx < mdLines.length && /^\s*\d+\.\s+/.test(mdLines[idx])) {
        items.push(mdLines[idx].trim().replace(/^\d+\.\s+/, ''))
        idx++
      }
      html.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join('')}</ol>`)
      continue
    }
    const paraLines: string[] = []
    while (
      idx < mdLines.length &&
      mdLines[idx].trim() &&
      !mdLines[idx].trim().startsWith('#') &&
      !mdLines[idx].trim().startsWith('>') &&
      !mdLines[idx].trim().startsWith('```') &&
      !/^\s*[-*]\s+/.test(mdLines[idx]) &&
      !/^\s*\d+\.\s+/.test(mdLines[idx])
    ) {
      paraLines.push(mdLines[idx].trim())
      idx++
    }
    html.push(`<p>${renderInline(paraLines.join(' '))}</p>`)
  }

  return {
    title: String(data.title || fallbackSlug),
    description: String(data.description || ''),
    slug: String(data.slug || fallbackSlug),
    category: String(data.category || 'Galaxy Guides'),
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    publishedAt: String(data.publishedAt || '2026-12-06'),
    updatedAt: String(data.updatedAt || data.publishedAt || '2026-12-06'),
    author: String(data.author || 'Alok • Galaxy'),
    readingTime: typeof data.readingTime === 'number' ? data.readingTime : 18,
    featured: Boolean(data.featured),
    faq: Array.isArray(data.faq) ? (data.faq as FaqItem[]) : [],
    toc,
    html: html.join('\n'),
  }
}
