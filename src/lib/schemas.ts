import { GALAXY_FAQS } from '../data/faq'
import type { ReleaseInfo } from '../hooks/useLatestRelease'
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from './seo'

const ORG_ID = `${SITE_URL}/#organization`
const AUTHOR_ID = `${SITE_URL}/#author`
const WEBSITE_ID = `${SITE_URL}/#website`
const APP_ID = `${SITE_URL}/#app`

export function getBaseEntities() {
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Galaxy',
      url: `${SITE_URL}/`,
      logo: DEFAULT_OG_IMAGE,
      sameAs: [
        'https://github.com/ikykalok/Galaxy-App',
        'https://github.com/ikykalok/Galaxy-Website',
        'https://www.instagram.com/ikyk.alok',
        'https://buymeacoffee.com/ikyk',
      ],
    },
    {
      '@type': 'Person',
      '@id': AUTHOR_ID,
      name: 'Alok',
      url: 'https://github.com/ikykalok',
      sameAs: [
        'https://github.com/ikykalok/Galaxy-App',
        'https://github.com/ikykalok/Galaxy-Website',
        'https://www.instagram.com/ikyk.alok',
        'https://buymeacoffee.com/ikyk',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { '@id': ORG_ID },
    },
  ]
}

export function getHomeSchemaGraph(latest: ReleaseInfo): Record<string, unknown>[] {
  return [
    ...getBaseEntities(),
    {
      '@type': 'MobileApplication',
      '@id': APP_ID,
      name: 'Galaxy',
      operatingSystem: 'Android 11+',
      applicationCategory: 'PhotographyApplication',
      ...(latest.hasApk
        ? {
            softwareVersion: latest.version,
            fileSize: latest.fileSizeMB,
            downloadUrl: latest.downloadUrl,
          }
        : {}),
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      installUrl: 'https://github.com/ikykalok/Galaxy-App/releases',
      image: DEFAULT_OG_IMAGE,
      description:
        'Free, ad-free, open-source Android gallery app with on-device CLIP AI search, built-in photo editor, 360-degree panorama viewer, and encrypted media vault.',
      author: { '@id': AUTHOR_ID },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: GALAXY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
      ],
    },
  ]
}

export function getSimplePageSchemaGraph(
  name: string,
  path: string,
  description: string
): Record<string, unknown>[] {
  return [
    ...getBaseEntities(),
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}${path}#webpage`,
      name,
      description,
      url: `${SITE_URL}${path}`,
      isPartOf: { '@id': WEBSITE_ID },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
      ],
    },
  ]
}

export function getBlogIndexSchemaGraph(): Record<string, unknown>[] {
  return [
    ...getBaseEntities(),
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'Galaxy Blog',
      description:
        'Practical guides on Android photo organization, on-device AI search, media privacy, RAW/HEIC formats, editing, and storage management.',
      url: `${SITE_URL}/blog`,
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      ],
    },
  ]
}

export function getBlogPostSchemaGraph(post: {
  title: string
  description: string
  slug: string
  category: string
  tags: string[]
  publishedAt: string
  updatedAt: string
  author: string
  wordCount?: number
  faq?: { question: string; answer: string }[]
}): Record<string, unknown>[] {
  const url = `${SITE_URL}/blog/${post.slug}`
  const graph: Record<string, unknown>[] = [
    ...getBaseEntities(),
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      image: DEFAULT_OG_IMAGE,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      articleSection: post.category,
      keywords: post.tags.join(', '),
      ...(post.wordCount ? { wordCount: post.wordCount } : {}),
      author: {
        '@type': 'Person',
        name: post.author || 'Alok',
      },
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ]

  if (post.faq && post.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    })
  }

  return graph
}
