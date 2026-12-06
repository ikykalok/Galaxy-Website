import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ToastProvider } from './context/DownloadToastContext'
import { useLatestRelease } from './hooks/useLatestRelease'
import { Navbar, type RoutePath } from './components/Navbar'
import { Hero } from './components/Hero'
import { VirtualGalaxyPhone } from './components/VirtualGalaxyPhone'
import { FeaturesGrid } from './components/FeaturesGrid'
import { FaqAccordion } from './components/FaqAccordion'
import { AboutSupportSection } from './components/AboutSupportSection'
import { Footer } from './components/Footer'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsConditions } from './pages/TermsConditions'
import { ReleasesPage } from './pages/ReleasesPage'
import { BlogIndexPage } from './pages/BlogIndexPage'
import { BlogPostPage } from './pages/BlogPostPage'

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
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 650)
    return () => clearTimeout(timer)
  }, [])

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
      {/* Fast Neo-Brutalist Entrance Preloader */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFE566]"
          >
            <motion.div
              initial={{ scale: 0.75, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="flex flex-col items-center gap-3 rounded-3xl border-[1.5px] border-[#111111] bg-[#FFFDF7] px-8 py-6"
            >
              <img
                src="/galaxy-logo.jpg"
                alt="Galaxy Logo"
                className="h-16 w-16 rounded-2xl border-[1.5px] border-[#111111] object-cover"
              />
              <span className="font-display text-2xl font-bold tracking-tight text-[#111111]">
                Galaxy
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <Navbar
          currentPath={currentPath}
          onNavigate={navigate}
          latest={latest}
        />

        <AnimatePresence mode="wait">
          {currentPath === '/' && (
            <motion.main
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Hero
                latest={latest}
                onOpenReleases={() => navigate('/releases')}
              />
              <VirtualGalaxyPhone latest={latest} />
              <FeaturesGrid latest={latest} />
              <FaqAccordion />
              <AboutSupportSection latest={latest} />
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
      </div>

      <Footer onNavigate={navigate} />
    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <GalaxyAppShell />
      </ToastProvider>
    </MotionConfig>
  )
}

export default App
