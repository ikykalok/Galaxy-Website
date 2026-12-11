import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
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
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems: { label: string; path: RoutePath; hash?: string }[] = [
    { label: 'Features', path: '/', hash: '#features' },
    { label: 'Demo', path: '/', hash: '#live-demo' },
    { label: 'Blog', path: '/blog' },
    { label: 'Releases', path: '/releases' },
    { label: 'About', path: '/', hash: '#about' },
  ]

  const handleLink = (path: RoutePath, hash?: string) => {
    setMobileOpen(false)
    onNavigate(path, hash)
  }

  return (
    <>
      {/* Subtle Sage Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#789575]"
      />

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'border-b border-[#2B3325]/15 bg-[#E5E8CE]/90 backdrop-blur-md'
            : 'bg-[#E5E8CE]/80 backdrop-blur-sm'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          {/* Left: Preserved Galaxy App Icon + Wordmark */}
          <a
            href="/#top"
            onClick={(e) => {
              e.preventDefault()
              handleLink('/', '#top')
            }}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery App Logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl border border-[#2B3325]/20 object-contain"
            />
            <span className="font-display text-lg font-medium tracking-tight text-[#2B3325]">
              Galaxy
            </span>
          </a>

          {/* Center Links (Desktop) */}
          <div className="hidden items-center gap-8 lg:flex">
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
                  className={`group relative py-1 text-sm font-normal transition-colors ${
                    isActive
                      ? 'font-medium text-[#2B3325]'
                      : 'text-[#2B3325]/80 hover:text-[#2B3325]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#2B3325] transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              )
            })}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            {latest.hasApk ? (
              <a
                href={latest.downloadUrl}
                onClick={() => notifyDownload(latest)}
                className="sage-press group hidden items-center gap-2.5 rounded-full border border-[#2B3325] px-5 py-2 text-sm font-normal text-[#2B3325] hover:bg-[#3F5036] hover:border-[#3F5036] hover:text-[#F1F3E2] sm:inline-flex"
              >
                <span>Get the App</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </a>
            ) : (
              <a
                href="/releases"
                onClick={(e) => {
                  e.preventDefault()
                  notifyDownload(latest)
                  handleLink('/releases')
                }}
                className="sage-press group hidden items-center gap-2.5 rounded-full border border-[#2B3325] px-5 py-2 text-sm font-normal text-[#2B3325] hover:bg-[#3F5036] hover:border-[#3F5036] hover:text-[#F1F3E2] sm:inline-flex"
              >
                <span>Get the App</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </a>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2B3325]/35 bg-[#ECEFD9] text-[#2B3325] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.6} />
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
              transition={{ duration: 0.18 }}
              className="border-t border-[#2B3325]/15 bg-[#E5E8CE] px-5 py-5 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2.5">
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
                      className="rounded-2xl border border-[#2B3325]/16 bg-[#ECEFD9] px-4 py-3 text-left text-sm font-normal text-[#2B3325] transition-colors hover:border-[#2B3325]/40"
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
              <div className="mt-3">
                {latest.hasApk ? (
                  <a
                    href={latest.downloadUrl}
                    onClick={() => {
                      setMobileOpen(false)
                      notifyDownload(latest)
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3F5036] py-3 text-sm font-medium text-[#F1F3E2]"
                  >
                    <span>Download Galaxy ({latest.version})</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                ) : (
                  <a
                    href="/releases"
                    onClick={(e) => {
                      e.preventDefault()
                      notifyDownload(latest)
                      handleLink('/releases')
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3F5036] py-3 text-sm font-medium text-[#F1F3E2]"
                  >
                    <span>Get the App</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
