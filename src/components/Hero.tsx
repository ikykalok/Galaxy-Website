import { motion } from 'framer-motion'
import { ArrowDown, Download, ExternalLink } from 'lucide-react'
import { GITHUB_RELEASES_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'

export function Hero({
  latest,
  onOpenReleases,
}: {
  latest: ReleaseInfo
  onOpenReleases: () => void
}) {
  const { notifyDownload } = useAppToast()

  return (
    <section id="top" className="relative pt-4 pb-6 lg:pt-8 lg:pb-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="flex flex-wrap items-center gap-2.5"
      >
        <span className="bg-[#d8202a] px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-white">
          OPEN-SOURCE ANDROID GALLERY
        </span>
        <span className="border border-[#1b150d] bg-white px-2.5 py-1 font-mono text-[12px] text-[#1b150d]">
          {latest.version} • {latest.fileSizeMB}
        </span>
      </motion.div>

      {/* Display Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.04 }}
        className="mt-5 font-display text-[44px] uppercase leading-[1.12] tracking-[0.01em] text-[#1b150d] sm:text-[56px] lg:text-[64px] lg:leading-[77px] lg:tracking-[0.64px]"
      >
        YOUR PHOTOS. YOUR PRIVACY.{' '}
        <span className="text-[#d8202a]">PURE SPEED.</span>
      </motion.h1>

      {/* Body Lead */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.08 }}
        className="mt-5 max-w-xl text-[17px] leading-[28px] text-[#1b150d] sm:text-[18px] sm:leading-[29px]"
      >
        Galaxy is a fast, open-source Android gallery app with on-device AI
        search, a built-in photo editor, 360° panorama viewer, and an
        encrypted media vault.
      </motion.p>

      {/* Action Row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: 0.12 }}
        className="mt-7 flex flex-wrap items-center gap-4"
      >
        <a
          href={latest.downloadUrl}
          onClick={() => notifyDownload(latest)}
          className="retro-btn-primary inline-flex h-11 items-center gap-2.5 px-5"
        >
          <Download className="h-4 w-4" strokeWidth={2.5} />
          <span>DOWNLOAD GALAXY APK</span>
        </a>

        <a
          href="#live-demo"
          className="retro-btn-secondary inline-flex h-11 items-center gap-2 px-5"
        >
          <span>TRY VIRTUAL APP</span>
          <ArrowDown className="h-4 w-4" strokeWidth={2.5} />
        </a>

        <a
          href="/releases"
          onClick={(e) => {
            e.preventDefault()
            onOpenReleases()
          }}
          className="retro-btn-amber inline-flex h-11 items-center gap-1.5 px-5"
        >
          <span>CHANGELOG</span>
          <ExternalLink className="h-4 w-4" strokeWidth={2.5} />
        </a>
      </motion.div>

      {/* Technical Metadata Strip */}
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#1b150d]/30 pt-4 font-mono text-[12px] text-[#1b150d]">
        <span>APACHE-2.0 LICENSE</span>
        <span>•</span>
        <span>ANDROID 11+ (API 30)</span>
        <span>•</span>
        <span>ZERO ADS OR TRACKERS</span>
        <span>•</span>
        <a
          href={GITHUB_RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-[#d8202a] underline underline-offset-2 hover:text-[#1b150d]"
        >
          VERIFY ON GITHUB →
        </a>
      </div>
    </section>
  )
}
