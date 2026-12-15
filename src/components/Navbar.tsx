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

function useLiveClock() {
  const [timeStr, setTimeStr] = useState(() => {
    const now = new Date()
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      setTimeStr(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      )
    }, 15000)
    return () => clearInterval(timer)
  }, [])

  return timeStr
}

export function Navbar({ currentPath, onNavigate, latest }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { notifyDownload } = useAppToast()
  const clock = useLiveClock()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  const navItems: { label: string; path: RoutePath; hash?: string }[] = [
    { label: 'HOME', path: '/', hash: '#top' },
    { label: 'DEMO', path: '/', hash: '#live-demo' },
    { label: 'FEATURES', path: '/', hash: '#features' },
    { label: 'FAQ', path: '/', hash: '#faq' },
    { label: 'BLOG', path: '/blog' },
    { label: 'RELEASES', path: '/releases' },
    { label: 'ABOUT', path: '/', hash: '#about' },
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
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-[#6E1D2B]"
      />

      <header className="sticky top-0 z-40 w-full border-b-2 border-[#1E1410] bg-[#FAF3E6]/95 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-5">
          {/* Left: Pixel Avatar + GALAXY OS + Nav Links */}
          <div className="flex min-w-0 items-center gap-3 lg:gap-5">
            <a
              href="/#top"
              onClick={(e) => {
                e.preventDefault()
                handleLink('/', '#top')
              }}
              className="flex shrink-0 items-center gap-2 focus:outline-none"
            >
              <img
                src="/images/avatar-pixel.png"
                alt="Alok Pixel Avatar"
                width={32}
                height={32}
                className="pixelated h-8 w-8 border-2 border-[#1E1410] bg-[#F4A582] object-cover"
              />
              <span className="font-pixel text-[13px] tracking-[0.04em] text-[#1E1410] sm:text-[14px]">
                GALAXY OS
              </span>
            </a>

            <span
              className="hidden h-4 w-[2px] bg-[#1E1410]/25 lg:inline-block"
              aria-hidden="true"
            />

            {/* Desktop Monospace/Pixel Links */}
            <div className="hidden items-center gap-3.5 lg:flex xl:gap-5">
              {navItems.map((item) => {
                const isActive =
                  (item.path === '/releases' && currentPath === '/releases') ||
                  (item.path === '/blog' &&
                    (currentPath === '/blog' ||
                      currentPath.startsWith('/blog/')))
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
                    className={`font-mono-os text-[12px] font-bold tracking-[0.05em] transition-colors ${
                      isActive
                        ? 'border-b-2 border-[#6E1D2B] pb-0.5 text-[#6E1D2B]'
                        : 'text-[#1E1410] hover:text-[#6E1D2B]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right: Retro Status Pills + Gold CTA + Live Clock */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Crimson Status Pill */}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Galaxy Open-Source on GitHub"
              className="hidden items-center gap-1.5 border-2 border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] text-[#FFFBF2] transition-colors hover:bg-[#8A2233] md:inline-flex"
            >
              <GitHubIcon className="h-3 w-3" />
              <span>OSS</span>
            </a>

            {/* Live Status Indicator */}
            <span className="hidden items-center gap-1.5 border border-[#1E1410]/40 bg-[#FFFBF2] px-2 py-1 font-mono-os text-[11px] font-semibold text-[#1E1410] xl:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              <span>AD-FREE</span>
            </span>

            {/* Gold Action Pill (GET APK) */}
            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="os-btn-gold inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] sm:px-3.5"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>GET APK</span>
            </a>

            {/* Live Clock */}
            <span className="hidden border-l-2 border-[#1E1410]/25 pl-2.5 font-mono text-[11px] font-bold tabular-nums text-[#6B5649] sm:inline-block">
              {clock}
            </span>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              className="os-btn flex h-8 w-8 items-center justify-center p-0 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Retro Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="border-t-2 border-[#1E1410] bg-[#FAF3E6] p-3 lg:hidden"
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
                      className="border-2 border-[#1E1410] bg-[#FFFBF2] px-3 py-2 text-left font-pixel text-[11px] text-[#1E1410] hover:bg-[#6E1D2B] hover:text-[#FFFBF2]"
                    >
                      {item.label}
                    </a>
                  )
                })}
              </div>
              <div className="mt-2.5 flex gap-2">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="os-btn flex flex-1 items-center justify-center gap-1.5 py-2"
                >
                  <GitHubIcon className="h-3.5 w-3.5" /> GITHUB
                </a>
                <a
                  href={latest.downloadUrl}
                  onClick={() => notifyDownload(latest)}
                  className="os-btn-crimson flex flex-1 items-center justify-center gap-1.5 py-2"
                >
                  <Download className="h-3.5 w-3.5" /> GET {latest.version}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
