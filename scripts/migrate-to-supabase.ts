import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { BlogFrontmatterSchema } from '../src/lib/blog-schema'

/**
 * Ready-to-run Supabase migration script.
 * Usage:
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx scripts/migrate-to-supabase.ts
 */
async function main() {
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.error(
      'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.'
    )
    process.exit(1)
  }

  const blogDir = path.resolve(process.cwd(), 'content/blog')
  if (!fs.existsSync(blogDir)) {
    console.error('content/blog directory not found.')
    process.exit(1)
  }

  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'))
  console.log(`Found ${files.length} MDX files to migrate...`)

  const rows = files.map((file) => {
    const raw = fs.readFileSync(path.join(blogDir, file), 'utf8')
    const parsed = matter(raw)
    const fm = BlogFrontmatterSchema.parse(parsed.data)

    return {
      slug: fm.slug,
      title: fm.title,
      meta_title: fm.metaTitle,
      meta_description: fm.metaDescription,
      excerpt: fm.excerpt,
      category: fm.category,
      tags: fm.tags,
      primary_keyword: fm.primaryKeyword,
      secondary_keywords: fm.secondaryKeywords,
      search_intent: fm.searchIntent,
      cluster: fm.cluster,
      published_at: fm.publishedAt,
      updated_at: fm.updatedAt,
      author_name: fm.author.name,
      author_role: fm.author.role,
      reading_time: fm.readingTime,
      featured: fm.featured,
      status: fm.status,
      cover_alt: fm.coverAlt,
      faqs: fm.faqs,
      content_mdx: parsed.content.trim(),
    }
  })

  const res = await fetch(`${supabaseUrl}/rest/v1/blogs?on_conflict=slug`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify(rows),
  })

  if (!res.ok) {
    const errText = await res.text()
    console.error(`Supabase migration failed (${res.status}): ${errText}`)
    process.exit(1)
  }

  console.log(`Successfully migrated ${rows.length} blog posts to Supabase.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
