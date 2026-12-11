import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, motion } from 'framer-motion'
import { ToastProvider } from './context/DownloadToastContext'
import { useLatestRelease } from './hooks/useLatestRelease'
import { Navbar, type RoutePath } from './components/Navbar'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'
import { applyPageSeo } from './lib/seo'
import { getHomeSchemaGraph, getSimplePageSchemaGraph } from './lib/schemas'

const VirtualGalaxyPhone = lazy(() =>
  import('./components/VirtualGalaxyPhone').then((m) => ({
    default: m.VirtualGalaxyPhone,
  }))
)
const FeaturesGrid = lazy(() =>
  import('./components/FeaturesGrid').then((m) => ({ default: m.FeaturesGrid }))
)
const FaqAccordion = lazy(() =>
  import('./components/FaqAccordion').then((m) => ({ default: m.FaqAccordion }))
)
const AboutSupportSection = lazy(() =>
  import('./components/AboutSupportSection').then((m) => ({
    default: m.AboutSupportSection,
  }))
)
const PrivacyPolicy = lazy(() =>
  import('./pages/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy }))
)
const TermsConditions = lazy(() =>
  import('./pages/TermsConditions').then((m) => ({ default: m.TermsConditions }))
)
const ReleasesPage = lazy(() =>
  import('./pages/ReleasesPage').then((m) => ({ default: m.ReleasesPage }))
)
const BlogIndexPage = lazy(() =>
  import('./pages/BlogIndexPage').then((m) => ({ default: m.BlogIndexPage }))
)
const BlogPostPage = lazy(() =>
  import('./pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))
)

function SectionSkeleton({ height = 'h-64' }: { height?: string }) {
  return (
    <div className="mx-auto mt-10 w-full max-w-5xl px-4">
      <div
        className={`${height} w-full animate-pulse rounded-3xl border border-[#2B3325]/10 bg-[#ECEFD9]/60`}
      />
    </div>
  )
}

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return '/'
  if (clean === '/privacy') return '/privacy'
  if (clean === '/terms') return '/terms'
  if (clean === '/releases') return '/releases'
  if (clean === '/blog') return '/blog'
  if (clean.startsWith('/blog/') && clean.length > 6) {
    return clean as RoutePath
  }
  return '/404'
}

function GalaxyAppShell() {
  const { latest, releases, loading } = useLatestRelease()
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  )

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (currentPath === '/') {
      applyPageSeo({
        title: `Galaxy (${latest.version}) — Free, Ad-Free Android Gallery App`,
        description:
          'Download Galaxy, the fast open-source Android gallery app with on-device AI search, built-in photo editor, encrypted vault, 360° panorama viewer, and zero ads.',
        path: '/',
        jsonLd: getHomeSchemaGraph(latest),
      })
    } else if (currentPath === '/privacy') {
      applyPageSeo({
        title: 'Privacy Policy — Galaxy Android Gallery App',
        description:
          'Galaxy keeps 100% of your photos, videos, and CLIP AI searches strictly on your Android device. Zero ads, zero analytics, and zero cloud uploads.',
        path: '/privacy',
        jsonLd: getSimplePageSchemaGraph(
          'Privacy Policy',
          '/privacy',
          '100% local media storage, Android permissions explained, and zero-tracking guarantee for Galaxy.'
        ),
      })
    } else if (currentPath === '/terms') {
      applyPageSeo({
        title: 'Terms & Conditions — Galaxy Android Gallery App',
        description:
          'Open-source Apache-2.0 license terms and official GitHub Releases APK distribution guidelines for the Galaxy Android gallery app.',
        path: '/terms',
        jsonLd: getSimplePageSchemaGraph(
          'Terms & Conditions',
          '/terms',
          'Apache-2.0 open-source license and official APK distribution terms for Galaxy.'
        ),
      })
    } else if (currentPath === '/releases') {
      applyPageSeo({
        title: `Releases & Changelog (${latest.version}) — Galaxy Android Gallery`,
        description:
          'Download verified Galaxy Android APK releases and read full changelogs synced directly from GitHub Releases.',
        path: '/releases',
        jsonLd: getSimplePageSchemaGraph(
          'Releases & Changelog',
          '/releases',
          'Official Galaxy Android APK releases and changelogs synced from GitHub Releases.'
        ),
      })
    } else if (currentPath === '/404') {
      applyPageSeo({
        title: 'Page Not Found — Galaxy Android Gallery',
        description: 'The requested page could not be found on the Galaxy website.',
        path: '/404',
        noindex: true,
      })
    }
  }, [currentPath, latest])

  const navigate = useCallback(
    (path: RoutePath, hash?: string) => {
      if (path !== currentPath) {
        window.history.pushState({}, '', path + (hash || ''))
        setCurrentPath(path)
      }

      if (hash && path === '/') {
        setTimeout(() => {
          if (hash === '#top') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          } else {
            const el = document.querySelector(hash)
            el?.scrollIntoView({ behavior: 'smooth' })
          }
        }, 80)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [currentPath]
  )

  return (
    <div className="sage-canvas min-h-screen flex flex-col justify-between">
      <div>
        <Navbar
          currentPath={currentPath}
          onNavigate={navigate}
          latest={latest}
        />

        <Suspense fallback={<SectionSkeleton height="h-96" />}>
          <AnimatePresence mode="wait">
            {currentPath === '/' && (
              <motion.main
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <Hero
                  latest={latest}
                  onOpenReleases={() => navigate('/releases')}
                />
                <Suspense fallback={<SectionSkeleton height="h-[680px]" />}>
                  <VirtualGalaxyPhone latest={latest} />
                </Suspense>
                <Suspense fallback={<SectionSkeleton height="h-80" />}>
                  <FeaturesGrid latest={latest} />
                </Suspense>
                <Suspense fallback={<SectionSkeleton height="h-64" />}>
                  <FaqAccordion />
                </Suspense>
                <Suspense fallback={<SectionSkeleton height="h-64" />}>
                  <AboutSupportSection latest={latest} />
                </Suspense>
              </motion.main>
            )}

            {currentPath === '/privacy' && (
              <PrivacyPolicy key="privacy" onNavigate={navigate} />
            )}

            {currentPath === '/terms' && (
              <TermsConditions key="terms" onNavigate={navigate} />
            )}

            {currentPath === '/releases' && (
              <ReleasesPage
                key="releases"
                releases={releases}
                loading={loading}
                onNavigate={navigate}
              />
            )}

            {currentPath === '/blog' && (
              <BlogIndexPage key="blog-index" onNavigate={navigate} />
            )}

            {currentPath.startsWith('/blog/') && (
              <BlogPostPage
                key={currentPath}
                slug={currentPath.slice('/blog/'.length)}
                latest={latest}
                onNavigate={navigate}
              />
            )}

            {currentPath === '/404' && (
              <main
                key="not-found"
                className="mx-auto w-full max-w-3xl px-4 pt-16 pb-20 text-center"
              >
                <div className="rounded-3xl border border-[#2B3325]/15 bg-[#ECEFD9] p-10 sm:p-12">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
                    404 • Not Found
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-4xl">
                    Page Not Found
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F6D56] sm:text-base">
                    That page does not exist or may have moved.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="/"
                      onClick={(e) => {
                        e.preventDefault()
                        navigate('/')
                      }}
                      className="sage-press inline-flex items-center gap-2 rounded-full bg-[#3F5036] px-6 py-3 text-sm font-medium text-[#F1F3E2] hover:bg-[#314029]"
                    >
                      Go to Home →
                    </a>
                    <a
                      href="/blog"
                      onClick={(e) => {
                        e.preventDefault()
                        navigate('/blog')
                      }}
                      className="sage-press inline-flex items-center gap-2 rounded-full border border-[#2B3325] px-6 py-3 text-sm font-medium text-[#2B3325] hover:bg-[#3F5036] hover:text-[#F1F3E2]"
                    >
                      Browse Blog
                    </a>
                  </div>
                </div>
              </main>
            )}
          </AnimatePresence>
        </Suspense>
      </div>

      <Footer onNavigate={navigate} />
    </div>
  )
}

export function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <GalaxyAppShell />
        </ToastProvider>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
