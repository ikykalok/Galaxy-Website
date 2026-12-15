import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { GITHUB_REPO_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import { GitHubIcon } from './BrandIcons'
import { fetchBlogIndex } from '../lib/blogCache'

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
    { label: 'Live Demo', path: '/', hash: '#live-demo' },
    { label: 'Features', path: '/', hash: '#features' },
    { label: 'FAQ', path: '/', hash: '#faq' },
    { label: 'About', path: '/', hash: '#about' },
    { label: 'Support', path: '/', hash: '#support' },
    { label: 'Blog', path: '/blog' },
    { label: 'Releases', path: '/releases' },
  ]

  const handleLink = (path: RoutePath, hash?: string) => {
    setMobileOpen(false)
    onNavigate(path, hash)
  }

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-[#d8202a]"
      />

      {/* Editorial Announcement / Release Banner */}
      <div className="border-b-2 border-[#1b150d] bg-[#f4aa00] px-4 py-1.5 text-center text-[#1b150d]">
        <a
          href="/releases"
          onClick={(e) => {
            e.preventDefault()
            handleLink('/releases')
          }}
          className="inline-flex flex-wrap items-center justify-center gap-2 text-[13px] font-bold tracking-wide hover:underline"
        >
          <span className="bg-[#1b150d] px-1.5 py-0.5 font-mono text-[11px] font-normal uppercase text-[#ffffff]">
            {latest.version}
          </span>
          <span>
            GALAXY ANDROID GALLERY — OPEN-SOURCE, AD-FREE &amp; ON-DEVICE AI
          </span>
          <span className="font-mono text-[11px] underline underline-offset-2">
            VIEW RELEASES →
          </span>
        </a>
      </div>

      <header
        className={`sticky top-0 z-40 w-full border-b-2 border-[#1b150d] bg-[#f1eadc] transition-all duration-150 ${
          scrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4">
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
              width={38}
              height={38}
              className="h-9 w-9 border-2 border-[#1b150d] bg-white object-contain"
            />
            <span className="font-display text-2xl uppercase tracking-[0.03em] text-[#1b150d]">
              GALAXY
            </span>
          </a>

          {/* Center Links (Desktop) */}
          <div className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => {
              const isActive =
                (item.path === '/releases' && currentPath === '/releases') ||
                (item.path === '/blog' &&
                  (currentPath === '/blog' || currentPath.startsWith('/blog/')))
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
                    handleLink(item.path, item.hash)
                  }}
                  className={`text-[14px] font-bold leading-5 transition-colors ${
                    isActive
                      ? 'border-b-2 border-[#d8202a] pb-0.5 text-[#d8202a]'
                      : 'text-[#1b150d] hover:text-[#d8202a]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Galaxy on GitHub"
              className="retro-btn-secondary hidden h-11 items-center gap-2 px-4 sm:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
              <span className="hidden md:inline">GITHUB</span>
            </a>

            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="retro-btn-primary inline-flex h-11 items-center gap-2 px-4 sm:px-5"
            >
              <Download className="h-4 w-4" strokeWidth={2.5} />
              <span>GET THE APP</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              className="retro-plate flex h-11 w-11 items-center justify-center bg-white text-[#1b150d] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={2.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="retro-plate mx-4 mt-3 bg-[#f1eadc] p-4 lg:hidden"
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
                      className="border border-[#1b150d] bg-white px-3 py-2.5 text-left text-[13px] font-bold text-[#1b150d] hover:bg-[#1b150d] hover:text-white"
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
              <div className="mt-3 flex gap-2.5">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="retro-btn-secondary flex h-11 flex-1 items-center justify-center gap-1.5"
                >
                  <GitHubIcon className="h-4 w-4" /> GITHUB
                </a>
                <a
                  href={latest.downloadUrl}
                  onClick={() => notifyDownload(latest)}
                  className="retro-btn-primary flex h-11 flex-1 items-center justify-center gap-1.5"
                >
                  <Download className="h-4 w-4" /> GET {latest.version}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
