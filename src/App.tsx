import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, motion } from 'framer-motion'
import { ToastProvider } from './context/DownloadToastContext'
import { useLatestRelease } from './hooks/useLatestRelease'
import { Navbar, type RoutePath } from './components/Navbar'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'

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
        className={`${height} w-full animate-pulse rounded-[28px] border-[1.5px] border-[#111111]/15 bg-white/60`}
      />
    </div>
  )
}

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/privacy') return '/privacy'
  if (clean === '/terms') return '/terms'
  if (clean === '/releases') return '/releases'
  if (clean === '/blog') return '/blog'
  if (clean.startsWith('/blog/') && clean.length > 6) {
    return clean as RoutePath
  }
  return '/'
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
    <div className="nb-dot-bg min-h-screen flex flex-col justify-between">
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
