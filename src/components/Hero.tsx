import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, ExternalLink, X } from 'lucide-react'
import {
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  type ReleaseInfo,
} from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import type { RoutePath } from './Navbar'
import {
  PixelCompanionSprite,
  PixelDocIcon,
  PixelFaqIcon,
  PixelFolderIcon,
  PixelHeartIcon,
  PixelNotebookIcon,
  PixelPackageIcon,
  PixelPhoneIcon,
  PixelShieldIcon,
  PixelSparkleIcon,
} from './PixelIcons'

interface DesktopIconItem {
  id: string
  label: string
  subtitle: string
  badge?: string
  icon: React.ReactNode
  onClick: () => void
  href: string
  external?: boolean
}

export function Hero({
  latest,
  onNavigate,
}: {
  latest: ReleaseInfo
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  const { notifyDownload } = useAppToast()
  const [dialogOpen, setDialogOpen] = useState(true)
  const [companionMood, setCompanionMood] = useState<'happy' | 'curious'>('happy')
  const [selectedIcon, setSelectedIcon] = useState<string>('apk')

  const desktopIcons: DesktopIconItem[] = [
    {
      id: 'apk',
      label: 'GALAXY.APK',
      subtitle: `${latest.version} • ${latest.fileSizeMB}`,
      badge: 'LATEST',
      icon: <PixelPackageIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: latest.downloadUrl,
      onClick: () => notifyDownload(latest),
    },
    {
      id: 'demo',
      label: 'LIVE DEMO',
      subtitle: 'Virtual Galaxy Phone',
      icon: <PixelPhoneIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '#live-demo',
      onClick: () => onNavigate('/', '#live-demo'),
    },
    {
      id: 'features',
      label: 'FEATURES',
      subtitle: 'AI Search & Vault',
      icon: <PixelSparkleIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '#features',
      onClick: () => onNavigate('/', '#features'),
    },
    {
      id: 'releases',
      label: 'RELEASES',
      subtitle: 'APK Changelogs',
      icon: <PixelFolderIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '/releases',
      onClick: () => onNavigate('/releases'),
    },
    {
      id: 'blog',
      label: 'BLOG',
      subtitle: '320+ Media Guides',
      badge: 'READ',
      icon: <PixelNotebookIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '/blog',
      onClick: () => onNavigate('/blog'),
    },
    {
      id: 'faq',
      label: 'FAQ.TXT',
      subtitle: 'Straight Answers',
      icon: <PixelFaqIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '#faq',
      onClick: () => onNavigate('/', '#faq'),
    },
    {
      id: 'support',
      label: 'SUPPORT',
      subtitle: 'About Alok & UPI',
      icon: <PixelHeartIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '#support',
      onClick: () => onNavigate('/', '#support'),
    },
    {
      id: 'privacy',
      label: 'PRIVACY',
      subtitle: '100% Offline Policy',
      icon: <PixelShieldIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '/privacy',
      onClick: () => onNavigate('/privacy'),
    },
    {
      id: 'terms',
      label: 'LICENSE',
      subtitle: 'Apache-2.0 Terms',
      icon: <PixelDocIcon className="h-11 w-11 sm:h-12 sm:w-12" />,
      href: '/terms',
      onClick: () => onNavigate('/terms'),
    },
  ]

  return (
    <section id="top" className="relative">
      {/* Main Retro Desktop OS Window */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="os-window relative overflow-hidden"
      >
        {/* OS Window Title Bar */}
        <div className="os-titlebar flex items-center justify-between px-3.5 py-2 sm:px-5">
          <div className="flex items-center gap-2.5">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy App Icon"
              className="pixelated h-5 w-5 border border-[#1E1410] bg-white object-contain"
            />
            <span className="font-pixel text-[11px] uppercase tracking-[0.06em] text-[#1E1410] sm:text-[12px]">
              GALAXY_DESKTOP.EXE — ANDROID GALLERY
            </span>
          </div>
          <div className="hidden items-center gap-2 font-mono text-[11px] font-bold text-[#6B5649] sm:flex">
            <span>{latest.version}</span>
            <span>•</span>
            <span>APACHE-2.0</span>
          </div>
        </div>

        {/* Desktop Canvas (Warm Sunset Gradient inside OS Window) */}
        <div
          className="relative overflow-hidden px-4 pt-6 pb-8 sm:px-7 sm:pt-8 sm:pb-10 lg:px-9"
          style={{
            background:
              'linear-gradient(180deg, rgba(247,178,139,0.55) 0%, rgba(252,200,155,0.5) 55%, rgba(253,230,184,0.65) 100%)',
          }}
        >
          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            {/* Left/Center: Desktop Icons + Hero Pitch */}
            <div className="lg:col-span-8">
              {/* Hero Eyebrow + Headline */}
              <div className="mb-6 border-2 border-[#1E1410] bg-[#FAF3E6]/95 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-[#1E1410] bg-[#6E1D2B] px-2 py-0.5 font-pixel text-[10px] uppercase tracking-[0.05em] text-[#FFFBF2]">
                    OPEN-SOURCE ANDROID GALLERY
                  </span>
                  <span className="border border-[#1E1410] bg-[#FFFBF2] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1E1410]">
                    {latest.version} • {latest.fileSizeMB} • ZERO ADS
                  </span>
                </div>

                <h1 className="mt-3.5 font-pixel text-[24px] uppercase leading-[1.25] tracking-[0.02em] text-[#1E1410] sm:text-[34px] lg:text-[38px]">
                  YOUR PHOTOS. YOUR PRIVACY.{' '}
                  <span className="text-[#6E1D2B]">PURE SPEED.</span>
                </h1>

                <p className="mt-3 max-w-2xl font-mono-os text-[13px] leading-[22px] text-[#1E1410] sm:text-[14px] sm:leading-[23px]">
                  Galaxy is a fast, offline-first Android gallery app with
                  on-device CLIP AI search, a built-in photo editor, 360°
                  panorama viewer, and an encrypted media vault.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={latest.downloadUrl}
                    onClick={() => notifyDownload(latest)}
                    className="os-btn-crimson inline-flex items-center gap-2 px-4 py-2.5"
                  >
                    <Download className="h-4 w-4" strokeWidth={2.5} />
                    <span>DOWNLOAD GALAXY APK</span>
                  </a>

                  <a
                    href="#live-demo"
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate('/', '#live-demo')
                    }}
                    className="os-btn inline-flex items-center gap-2 px-4 py-2.5"
                  >
                    <span>TRY LIVE DEMO</span>
                    <ArrowDown className="h-4 w-4" strokeWidth={2.5} />
                  </a>

                  <a
                    href={GITHUB_RELEASES_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="os-btn-gold inline-flex items-center gap-1.5 px-3.5 py-2.5"
                  >
                    <span>GITHUB</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </a>
                </div>
              </div>

              {/* Interactive Pixel Desktop Icon Grid */}
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:gap-4">
                {desktopIcons.map((item) => {
                  const isSelected = selectedIcon === item.id
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        if (!item.external && item.id !== 'apk') {
                          e.preventDefault()
                        }
                        setSelectedIcon(item.id)
                        item.onClick()
                      }}
                      className={`group relative flex flex-col items-center rounded p-2 text-center transition-colors ${
                        isSelected
                          ? 'border-2 border-dashed border-[#1E1410] bg-[#FFFBF2]/65'
                          : 'border-2 border-transparent hover:border-[#1E1410]/40 hover:bg-[#FFFBF2]/45'
                      }`}
                    >
                      {item.badge && (
                        <span className="absolute -top-1.5 right-1 border border-[#1E1410] bg-[#F4C44E] px-1.5 py-0.5 font-pixel text-[8px] leading-none text-[#1E1410]">
                          {item.badge}
                        </span>
                      )}

                      <div className="transition-transform duration-150 group-hover:-translate-y-1">
                        {item.icon}
                      </div>

                      <span
                        className={`mt-2 inline-block border border-[#1E1410] px-1.5 py-0.5 font-pixel text-[10px] leading-tight tracking-[0.03em] ${
                          isSelected
                            ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                            : 'bg-[#FFFBF2] text-[#1E1410] group-hover:bg-[#1E1410] group-hover:text-[#FFFBF2]'
                        }`}
                      >
                        {item.label}
                      </span>

                      <span className="mt-1 line-clamp-1 font-mono-os text-[10px] font-medium text-[#1E1410]/85">
                        {item.subtitle}
                      </span>
                    </a>
                  )
                })}
              </div>

              {/* Bottom-Left Floating Retro Dialogue / Status Box */}
              {dialogOpen && (
                <div className="mt-6 flex items-end gap-3">
                  <div className="hidden shrink-0 flex-col items-center sm:flex">
                    <PixelCompanionSprite
                      mood={companionMood}
                      className="h-12 w-12"
                    />
                  </div>

                  <div className="max-w-md flex-1 border-2 border-[#1E1410] bg-[#FAF3E6] shadow-[3px_3px_0px_#1E1410]">
                    <div className="flex items-center justify-between border-b-2 border-[#1E1410] bg-[#F5ECDC] px-2.5 py-1">
                      <span className="flex items-center gap-1.5 font-pixel text-[9px] uppercase text-[#1E1410]">
                        <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                        GALAXY STATUS
                      </span>
                      <button
                        type="button"
                        onClick={() => setDialogOpen(false)}
                        aria-label="Close status box"
                        className="flex h-4 w-4 items-center justify-center border border-[#1E1410] bg-[#FFFBF2] text-[#1E1410] hover:bg-[#6E1D2B] hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="p-3">
                      <p className="font-mono-os text-[12px] leading-[18px] text-[#1E1410]">
                        {companionMood === 'happy'
                          ? 'Welcome to Galaxy OS! 100% offline Android gallery — zero ads, zero tracking, instant on-device AI search.'
                          : 'Tip: Scroll down to test the interactive Virtual Galaxy Phone or click BLOG to read 320+ Android media guides.'}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setCompanionMood('happy')}
                          className={`border border-[#1E1410] px-2 py-0.5 font-pixel text-[9px] ${
                            companionMood === 'happy'
                              ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                              : 'bg-[#FFFBF2] text-[#1E1410]'
                          }`}
                        >
                          INFO
                        </button>
                        <button
                          type="button"
                          onClick={() => setCompanionMood('curious')}
                          className={`border border-[#1E1410] px-2 py-0.5 font-pixel text-[9px] ${
                            companionMood === 'curious'
                              ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                              : 'bg-[#FFFBF2] text-[#1E1410]'
                          }`}
                        >
                          TIP
                        </button>
                        <a
                          href={GITHUB_REPO_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="border border-[#1E1410] bg-[#F4C44E] px-2 py-0.5 font-pixel text-[9px] text-[#1E1410] hover:bg-[#EAB308]"
                        >
                          SOURCE CODE
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Custom Pixel-Art Character Portrait Anchor */}
            <div className="relative flex flex-col items-center justify-end lg:col-span-4">
              <div className="relative flex flex-col items-center">
                <img
                  src="/images/character-pixel.png"
                  alt="Alok — Creator of Galaxy Android Gallery"
                  width={340}
                  height={340}
                  className="pixelated pointer-events-none relative z-10 h-56 w-auto select-none object-contain drop-shadow-[4px_4px_0px_rgba(30,20,16,0.35)] sm:h-64 lg:h-80"
                />
                <div className="mt-2 border-2 border-[#1E1410] bg-[#FFFBF2] px-3 py-1 font-pixel text-[10px] text-[#1E1410] shadow-[2px_2px_0px_#1E1410]">
                  ALOK • GALAXY CREATOR
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
