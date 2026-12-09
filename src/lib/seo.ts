export const SITE_URL = 'https://galaxy-website-and-apk.vercel.app'
export const SITE_NAME = 'Galaxy Android Gallery'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/galaxy-logo.png`

export function upsertMeta(name: string, content: string, isProp = false) {
  if (typeof document === 'undefined') return
  const attr = isProp ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function setCanonical(url: string) {
  if (typeof document === 'undefined') return
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

export function setDynamicJsonLd(graph: Record<string, unknown>[]) {
  if (typeof document === 'undefined') return
  const id = 'galaxy-dynamic-schema'
  let script = document.getElementById(id) as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  })
}

export interface PageSeoOptions {
  title: string
  description: string
  path: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: Record<string, unknown>[]
}

export function applyPageSeo({
  title,
  description,
  path,
  ogType = 'website',
  noindex = false,
  jsonLd,
}: PageSeoOptions) {
  if (typeof document === 'undefined') return
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '')
  const canonicalUrl = `${SITE_URL}${normalizedPath}`

  document.title = title
  upsertMeta('description', description)
  upsertMeta('robots', noindex ? 'noindex, follow' : 'index, follow')
  upsertMeta('og:site_name', SITE_NAME, true)
  upsertMeta('og:url', canonicalUrl, true)
  upsertMeta('og:title', title, true)
  upsertMeta('og:description', description, true)
  upsertMeta('og:type', ogType, true)
  upsertMeta('og:image', DEFAULT_OG_IMAGE, true)
  upsertMeta('twitter:card', 'summary')
  upsertMeta('twitter:title', title)
  upsertMeta('twitter:description', description)
  upsertMeta('twitter:image', DEFAULT_OG_IMAGE)

  setCanonical(canonicalUrl)

  if (jsonLd && jsonLd.length > 0) {
    setDynamicJsonLd(jsonLd)
  }
}
