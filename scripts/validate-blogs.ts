import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { BlogFrontmatterSchema } from '../src/lib/blog-schema'

const BANNED_PHRASES = [
  "in today's fast-paced",
  'in todays fast-paced',
  'dive deep into',
  'delve into',
  'unlock the power',
  'game-changer',
  'game changer',
  'in conclusion',
  'seamless experience',
  'tapestry of',
  'testament to',
  'revolutionize',
  'supercharge',
  'ever-evolving landscape',
]

function main() {
  const blogDir = path.resolve(process.cwd(), 'content/blog')
  if (!fs.existsSync(blogDir)) {
    console.error('content/blog directory not found.')
    process.exit(1)
  }

  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'))
  if (files.length === 0) {
    console.log('No .mdx files found in content/blog.')
    return
  }

  const roadmapPath = path.resolve(process.cwd(), 'content/blog-roadmap.json')
  const roadmapSlugs = new Set<string>()
  if (fs.existsSync(roadmapPath)) {
    try {
      const roadmap = JSON.parse(fs.readFileSync(roadmapPath, 'utf8')) as {
        topics?: Array<{ slug: string }>
      }
      for (const t of roadmap.topics || []) {
        roadmapSlugs.add(t.slug)
      }
    } catch {
      // Ignore if roadmap is not valid JSON yet
    }
  }

  const seenSlugs = new Set<string>()
  const seenKeywords = new Set<string>()
  const existingSlugs = new Set(files.map((f) => f.replace(/\.mdx$/, '')))
  const errors: string[] = []

  for (const file of files) {
    const raw = fs.readFileSync(path.join(blogDir, file), 'utf8')
    const parsed = matter(raw)
    const result = BlogFrontmatterSchema.safeParse(parsed.data)

    if (!result.success) {
      errors.push(
        `[${file}] Frontmatter invalid: ${result.error.issues
          .map((i) => `${i.path.join('.')}: ${i.message}`)
          .join('; ')}`
      )
      continue
    }

    const fm = result.data
    const expectedSlug = file.replace(/\.mdx$/, '')
    if (fm.slug !== expectedSlug) {
      errors.push(`[${file}] Slug "${fm.slug}" does not match filename "${expectedSlug}"`)
    }

    if (seenSlugs.has(fm.slug)) {
      errors.push(`[${file}] Duplicate slug: ${fm.slug}`)
    }
    seenSlugs.add(fm.slug)

    const kw = fm.primaryKeyword.toLowerCase().trim()
    if (seenKeywords.has(kw)) {
      errors.push(`[${file}] Duplicate primaryKeyword: ${fm.primaryKeyword}`)
    }
    seenKeywords.add(kw)

    const lowerBody = parsed.content.toLowerCase()
    for (const phrase of BANNED_PHRASES) {
      if (lowerBody.includes(phrase)) {
        errors.push(`[${file}] Banned AI phrase detected: "${phrase}"`)
      }
    }

    const wordCount = parsed.content.trim().split(/\s+/).length
    const emDashCount = (parsed.content.match(/—/g) || []).length
    const maxEmDashes = Math.max(1, Math.ceil(wordCount / 500))
    if (emDashCount > maxEmDashes) {
      errors.push(
        `[${file}] Too many em-dashes (${emDashCount} > max ${maxEmDashes} for ${wordCount} words)`
      )
    }

    // Check internal /blog/<slug> links
    const linkMatches = parsed.content.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)
    for (const m of linkMatches) {
      const targetSlug = m[1]
      if (!existingSlugs.has(targetSlug) && !roadmapSlugs.has(targetSlug)) {
        errors.push(`[${file}] Broken internal link: /blog/${targetSlug}`)
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Validation failed with ${errors.length} issue(s):`)
    for (const err of errors.slice(0, 30)) {
      console.error(`  - ${err}`)
    }
    process.exit(1)
  }

  console.log(`Validated ${files.length} blog post(s) with 0 errors.`)
}

main()
