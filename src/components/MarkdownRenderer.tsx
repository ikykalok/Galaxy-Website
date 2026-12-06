import React from 'react'
import type { RoutePath } from './Navbar'

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = []
  for (const line of markdown.split('\n')) {
    const m2 = line.match(/^##\s+(.+)$/)
    if (m2) {
      const text = m2[1].trim()
      headings.push({ id: slugifyHeading(text), text, level: 2 })
      continue
    }
    const m3 = line.match(/^###\s+(.+)$/)
    if (m3) {
      const text = m3[1].trim()
      headings.push({ id: slugifyHeading(text), text, level: 3 })
    }
  }
  return headings
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function renderInline(
  text: string,
  onNavigate: (path: RoutePath, hash?: string) => void
): React.ReactNode[] {
  const parts: React.ReactNode[] = []
  const regex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }
    if (match[2] && match[3]) {
      const label = match[2]
      const href = match[3]
      if (href.startsWith('/blog/') || href === '/blog' || href === '/') {
        parts.push(
          <button
            key={match.index}
            type="button"
            onClick={() => onNavigate(href as RoutePath)}
            className="font-bold text-[#111111] underline decoration-[#FFE566] decoration-2 underline-offset-2 hover:bg-[#FFF3B0]"
          >
            {label}
          </button>
        )
      } else {
        parts.push(
          <a
            key={match.index}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[#111111] underline decoration-[#E5D9FF] decoration-2 underline-offset-2 hover:bg-[#E5D9FF]"
          >
            {label}
          </a>
        )
      }
    } else if (match[4]) {
      parts.push(
        <strong key={match.index} className="font-bold text-[#111111]">
          {match[4]}
        </strong>
      )
    } else if (match[5]) {
      parts.push(
        <code
          key={match.index}
          className="rounded-md border border-[#111111]/20 bg-[#FAF8F3] px-1.5 py-0.5 font-mono text-[13px] font-semibold text-[#111111]"
        >
          {match[5]}
        </code>
      )
    }
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }
  return parts
}

export function MarkdownRenderer({
  content,
  onNavigate,
}: {
  content: string
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  const lines = content.split('\n')
  const blocks: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trimEnd()

    if (!line.trim()) {
      i++
      continue
    }

    // Headings
    const h2 = line.match(/^##\s+(.+)$/)
    if (h2) {
      const text = h2[1].trim()
      blocks.push(
        <h2
          key={`h2-${i}`}
          id={slugifyHeading(text)}
          className="mt-9 mb-3 scroll-mt-28 font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl"
        >
          {text}
        </h2>
      )
      i++
      continue
    }

    const h3 = line.match(/^###\s+(.+)$/)
    if (h3) {
      const text = h3[1].trim()
      blocks.push(
        <h3
          key={`h3-${i}`}
          id={slugifyHeading(text)}
          className="mt-7 mb-2.5 scroll-mt-28 font-display text-xl font-bold text-[#111111]"
        >
          {text}
        </h3>
      )
      i++
      continue
    }

    // Blockquote / Callout
    if (line.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trimStart().startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''))
        i++
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-5 rounded-2xl border-[1.5px] border-[#111111] bg-[#FFF3B0] p-4 text-sm font-medium leading-relaxed text-[#111111] sm:p-5 sm:text-base"
        >
          {renderInline(quoteLines.join(' '), onNavigate)}
        </blockquote>
      )
      continue
    }

    // Markdown Table
    if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
      const headerCells = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim())
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(
          lines[i]
            .split('|')
            .slice(1, -1)
            .map((c) => c.trim())
        )
        i++
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-6 overflow-x-auto rounded-2xl border-[1.5px] border-[#111111] bg-white"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b-[1.5px] border-[#111111] bg-[#E5D9FF]">
              <tr>
                {headerCells.map((h, idx) => (
                  <th key={idx} className="px-4 py-3 font-display font-bold text-[#111111]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-[#111111]/15 last:border-b-0"
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 font-medium text-[#222222]">
                      {renderInline(cell, onNavigate)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      continue
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, ''))
        i++
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2 pl-5 list-disc text-base leading-relaxed text-[#222222]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, onNavigate)}</li>
          ))}
        </ul>
      )
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''))
        i++
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 space-y-2 pl-5 list-decimal text-base leading-relaxed text-[#222222]">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, onNavigate)}</li>
          ))}
        </ol>
      )
      continue
    }

    // Paragraph
    const paraLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('>') &&
      !lines[i].startsWith('|') &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim())
      i++
    }
    blocks.push(
      <p
        key={`p-${i}`}
        className="my-4 text-base font-normal leading-[1.75] text-[#222222]"
      >
        {renderInline(paraLines.join(' '), onNavigate)}
      </p>
    )
  }

  return <div>{blocks}</div>
}
