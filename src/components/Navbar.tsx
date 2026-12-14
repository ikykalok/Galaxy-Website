import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { GITHUB_REPO_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import { GitHubIcon } from './BrandIcons'
import { fetchBlogIndex } from '../lib/blogCache'
import type { LgNavbarElementInstance } from '../types/liquid-glass'
import { registerLgNavbar } from '../lib/liquid-glass/lgNavbar'

registerLgNavbar()

export type RoutePath =
  | '/'
  | '/privacy'
  | '/terms'
  | '/releases'
  | '/blog'
  | `/blog/${string}`
  | '/404'

interface NavbarProps {
  currentPath: RoutePath
  onNavigate: (path: RoutePath, hash?: string) => void
  latest: ReleaseInfo
}

export function Navbar({ currentPath, onNavigate, latest }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lgNavRef = useRef<LgNavbarElementInstance | null>(null)
  const { notifyDownload } = useAppToast()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems: { label: string; path: RoutePath; hash?: string }[] = [
    { label: 'Home', path: '/', hash: '#top' },
    { label: 'Demo', path: '/', hash: '#live-demo' },
    { label: 'Features', path: '/', hash: '#features' },
    { label: 'Blog', path: '/blog' },
    { label: 'FAQ', path: '/', hash: '#faq' },
    { label: 'About', path: '/', hash: '#about' },
  ]

  useEffect(() => {
    let activeIdx = 0
    if (currentPath === '/blog' || currentPath.startsWith('/blog/')) {
      activeIdx = 3
    } else if (currentPath === '/releases') {
      activeIdx = 0
    }
    lgNavRef.current?.setCurrent(activeIdx)
  }, [currentPath])

  const handleLink = (path: RoutePath, hash?: string) => {
    setMobileOpen(false)
    onNavigate(path, hash)
  }

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#7C3AED]"
      />

      <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4">
        <nav
          className={`lg-glass-strong flex items-center justify-between rounded-full px-3.5 transition-all duration-200 sm:px-5 ${
            scrolled ? 'py-2' : 'py-2.5'
          }`}
        >
          {/* Left: Logo + Wordmark */}
          <a
            href="/#top"
            onClick={(e) => {
              e.preventDefault()
              handleLink('/', '#top')
            }}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery App Logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl border border-white/70 object-contain shadow-xs"
            />
            <span className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
              Galaxy
            </span>
          </a>

          {/* Center: Custom Liquid Glass Capsule (<lg-navbar>) */}
          <div className="hidden lg:flex">
            <lg-navbar ref={lgNavRef} tone="light">
              {navItems.map((item, idx) => {
                const href = item.hash ? `${item.path}${item.hash}` : item.path
                return (
                  <a
                    key={item.label}
                    href={href}
                    onMouseEnter={
                      item.path === '/blog'
                        ? () => void fetchBlogIndex().catch(() => {})
                        : undefined
                    }
                    onClick={(e) => {
                      e.preventDefault()
                      lgNavRef.current?.setCurrent(idx)
                      handleLink(item.path, item.hash)
                    }}
                  >
                    {item.label}
                  </a>
                )
              })}
            </lg-navbar>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Galaxy on GitHub"
              className="nb-press hidden items-center gap-1.5 rounded-full border border-white/70 bg-white/70 px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs backdrop-blur-md hover:bg-white sm:inline-flex"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span className="hidden md:inline">GitHub</span>
            </a>

            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="nb-press lg-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold sm:text-sm"
            >
              <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.25} />
              <span>Get the App</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-white/75 text-[#0F172A] shadow-2xs backdrop-blur-md lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={2.25} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2.25} />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="lg-glass-strong mt-2.5 rounded-3xl p-4 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const href = item.hash ? `${item.path}${item.hash}` : item.path
                  return (
                    <a
                      key={item.label}
                      href={href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleLink(item.path, item.hash)
                      }}
                      className="rounded-2xl border border-white/70 bg-white/75 px-3.5 py-2.5 text-left text-xs font-semibold text-[#0F172A] transition-colors hover:bg-white hover:text-[#3B82F6]"
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
              <div className="mt-3 flex gap-2">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/70 bg-white/80 py-2.5 text-xs font-semibold text-[#0F172A]"
                >
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={latest.downloadUrl}
                  onClick={() => notifyDownload(latest)}
                  className="lg-btn-primary flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold"
                >
                  <Download className="h-4 w-4" /> Get {latest.version}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
