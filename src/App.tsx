import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, motion } from 'framer-motion'
import { ToastProvider } from './context/DownloadToastContext'
import { useLatestRelease } from './hooks/useLatestRelease'
import { Navbar, type RoutePath } from './components/Navbar'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'
import { SunsetPixelSky } from './components/SunsetPixelSky'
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
    <div className="mx-auto mt-10 w-full max-w-6xl px-4">
      <div
        className={`${height} w-full animate-pulse border border-[#1b150d]/25 bg-[#f1eadc]`}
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
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      <SunsetPixelSky />

      <div className="relative z-10">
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
                className="mx-auto w-full max-w-6xl space-y-10 px-3 pt-6 pb-8 sm:px-4 lg:space-y-12 lg:pt-8"
              >
                <Hero latest={latest} onNavigate={navigate} />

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
                className="mx-auto w-full max-w-3xl px-4 pt-12 pb-16 text-center"
              >
                <div className="os-window overflow-hidden">
                  <div className="os-titlebar flex items-center justify-between px-4 py-2">
                    <span className="font-pixel text-[11px] uppercase text-[#1E1410]">
                      ERROR_404.EXE
                    </span>
                    <span className="border border-[#1E1410] bg-[#6E1D2B] px-1.5 py-0.5 font-pixel text-[9px] text-[#FFFBF2]">
                      NOT FOUND
                    </span>
                  </div>
                  <div className="p-8 sm:p-10">
                    <h1 className="font-pixel text-[28px] uppercase text-[#1E1410] sm:text-[36px]">
                      PAGE NOT FOUND
                    </h1>
                    <p className="mt-3 font-mono-os text-[14px] leading-[22px] text-[#6B5649]">
                      That page does not exist or may have moved.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                      <a
                        href="/"
                        onClick={(e) => {
                          e.preventDefault()
                          navigate('/')
                        }}
                        className="os-btn-crimson inline-flex items-center px-5 py-2.5"
                      >
                        GO TO HOME
                      </a>
                      <a
                        href="/blog"
                        onClick={(e) => {
                          e.preventDefault()
                          navigate('/blog')
                        }}
                        className="os-btn inline-flex items-center px-5 py-2.5"
                      >
                        BROWSE BLOG
                      </a>
                    </div>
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
