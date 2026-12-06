import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { BlogFrontmatterSchema, type BlogPost } from '../src/lib/blog-schema'

const SITE_URL = 'https://galaxy-gallery.vercel.app'

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function main() {
  const blogDir = path.resolve(process.cwd(), 'content/blog')
  const posts: BlogPost[] = []

  if (fs.existsSync(blogDir)) {
    const files = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'))
    for (const file of files) {
      const raw = fs.readFileSync(path.join(blogDir, file), 'utf8')
      const parsed = matter(raw)
      const fm = BlogFrontmatterSchema.parse(parsed.data)
      if (fm.status === 'published') {
        posts.push({ ...fm, content: parsed.content.trim() })
      }
    }
  }

  posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

  // 1. Write pre-parsed JSON index for Vite bundle
  const outJsonPath = path.resolve(process.cwd(), 'src/data/generated-blogs.json')
  fs.mkdirSync(path.dirname(outJsonPath), { recursive: true })
  fs.writeFileSync(outJsonPath, JSON.stringify(posts, null, 2), 'utf8')

  // 2. Write public/sitemap.xml
  const staticRoutes = ['', '/blog', '/releases', '/privacy', '/terms']
  const urls = [
    ...staticRoutes.map(
      (r) =>
        `  <url>\n    <loc>${SITE_URL}${r}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${r === '' ? '1.0' : '0.8'}</priority>\n  </url>`
    ),
    ...posts.map(
      (p) =>
        `  <url>\n    <loc>${SITE_URL}/blog/${p.slug}</loc>\n    <lastmod>${p.updatedAt}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    ),
  ]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  fs.writeFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), sitemap, 'utf8')

  // 3. Write public/robots.txt
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  fs.writeFileSync(path.resolve(process.cwd(), 'public/robots.txt'), robots, 'utf8')

  // 4. Write public/rss.xml
  const rssItems = posts.slice(0, 50).map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE_URL}/blog/${p.slug}</link>
      <guid>${SITE_URL}/blog/${p.slug}</guid>
      <pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(p.metaDescription)}</description>
    </item>`
  )
  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Galaxy Android Gallery Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Practical Android photography, gallery organization, privacy, and media format guides.</description>
${rssItems.join('\n')}
  </channel>
</rss>\n`
  fs.writeFileSync(path.resolve(process.cwd(), 'public/rss.xml'), rss, 'utf8')

  console.log(
    `Generated SEO files: ${posts.length} published post(s) -> generated-blogs.json, sitemap.xml, robots.txt, rss.xml`
  )
}

main()
