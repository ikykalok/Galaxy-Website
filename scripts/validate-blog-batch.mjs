import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content', 'blog')
const LOCK_FILE = path.join(ROOT, 'data', 'existing-blogs.lock.json')

const BANNED_AI_PATTERNS = [
  /\bdelve\b/i,
  /\btapestry\b/i,
  /\bgame-changer\b/i,
  /\bcrucial\b/i,
  /\bpivotal\b/i,
  /\b(digital|evolving|fast-paced|broader)\s+landscape\b/i,
  /\btestament\b/i,
  /\bunderscore\b/i,
  /\bshowcase\b/i,
  /\bseamless\b/i,
  /\bvibrant\b/i,
  /\brobust\b/i,
  /\bmoreover\b/i,
  /\bfurthermore\b/i,
  /\badditionally\b/i,
  /\bconsequently\b/i,
  /\bnotably\b/i,
  /in conclusion/i,
  /in today['’]s/i,
  /it is important to note/i,
]

function countProseWords(body) {
  const withoutCode = body.replace(/```[\s\S]*?```/g, ' ')
  const withoutTags = withoutCode.replace(/<[^>]+>/g, ' ')
  return withoutTags.split(/\s+/).filter(Boolean).length
}

function main() {
  const lockedSlugs = new Set()
  if (fs.existsSync(LOCK_FILE)) {
    const lock = JSON.parse(
      fs.readFileSync(LOCK_FILE, 'utf8').replace(/^\uFEFF/, '')
    )
    for (const entry of lock.files || []) {
      lockedSlugs.add(entry.slug)
    }
  }

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .sort()

  const allSlugs = new Set(files.map((f) => f.replace(/\.mdx$/, '')))
  const failures = []
  let newCount = 0

  for (const file of files) {
    const slug = file.replace(/\.mdx$/, '')
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8')
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
    if (!fm) {
      failures.push(`${file}: missing frontmatter`)
      continue
    }

    const body = fm[2]
    const isLocked = lockedSlugs.has(slug)

    for (const rx of BANNED_AI_PATTERNS) {
      if (rx.test(raw)) {
        failures.push(`${file}: banned AI pattern ${rx}`)
      }
    }

    for (const m of body.matchAll(/\]\((\/blog\/[a-z0-9-]+)\)/g)) {
      const target = m[1].replace('/blog/', '')
      if (!allSlugs.has(target)) {
        failures.push(`${file}: broken internal link /blog/${target}`)
      }
    }

    if (!isLocked) {
      newCount++
      const words = countProseWords(body)
      if (words < 4000) {
        failures.push(`${file}: ${words} words (minimum 4,000 required for new posts)`)
      }
    }
  }

  // Verify all locked files are still present
  for (const locked of lockedSlugs) {
    if (!allSlugs.has(locked)) {
      failures.push(`PROTECTED FILE MISSING: content/blog/${locked}.mdx`)
    }
  }

  if (failures.length > 0) {
    console.error(`Validation failed (${failures.length} issues):`)
    for (const f of failures.slice(0, 30)) console.error(` - ${f}`)
    process.exit(1)
  }

  console.log(
    `Validation passed: ${lockedSlugs.size} locked posts intact, ${newCount} new 4,000+ word posts verified.`
  )
}

main()
