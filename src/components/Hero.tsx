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
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-10 sm:pt-16 sm:pb-14"
    >
      {/* Subtle ambient light accents */}
      <motion.div
        animate={{ y: [0, -12, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 top-10 hidden h-72 w-72 rounded-full bg-[#BFDBFE]/45 blur-3xl md:block"
      />
      <motion.div
        animate={{ y: [0, 12, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute -right-24 top-16 hidden h-72 w-72 rounded-full bg-[#DDD6FE]/45 blur-3xl md:block"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        {/* Live Auto-Updated Version Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="lg-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#0F172A]"
        >
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          <span className="font-mono text-[11px] sm:text-xs">
            Latest Release • {latest.version} • Free Android APK ({latest.fileSizeMB})
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.06 }}
          className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0F172A] sm:text-6xl lg:text-[64px]"
        >
          Your Photos. Your Privacy.{' '}
          <span className="inline-block rounded-2xl border border-white/80 bg-gradient-to-r from-[#DBEAFE]/80 via-[#E0E7FF]/80 to-[#EDE9FE]/80 px-3.5 py-0.5 text-[#3B82F6] shadow-xs backdrop-blur-md">
            Pure Speed.
          </span>
        </motion.h1>

        {/* Crisp 2-line subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.12 }}
          className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#334155] sm:text-lg"
        >
          Galaxy is a fast, open-source Android gallery app with on-device AI
          search, a built-in photo editor, 360° panorama viewer, and an
          encrypted media vault.
        </motion.p>

        {/* Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.18 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href={latest.downloadUrl}
            onClick={() => notifyDownload(latest)}
            className="nb-press lg-btn-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-sm font-semibold sm:text-base"
          >
            <Download className="h-4 w-4" strokeWidth={2.25} />
            Download Galaxy APK
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
              {latest.version}
            </span>
          </a>

          <a
            href="#live-demo"
            className="nb-press lg-glass-strong inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold text-[#0F172A] hover:bg-white sm:text-base"
          >
            Try Virtual App
            <ArrowDown className="h-4 w-4" strokeWidth={2.25} />
          </a>

          <a
            href="/releases"
            onClick={(e) => {
              e.preventDefault()
              onOpenReleases()
            }}
            className="nb-press lg-glass inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 font-display text-sm font-semibold text-[#3B82F6] hover:bg-white/80"
          >
            Changelog
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.25} />
          </a>
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#475569]">
          <span>Free &amp; open-source (Apache-2.0) • Android 11+ • Zero ads or trackers</span>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#0F172A] underline decoration-[#3B82F6]/40 underline-offset-4 hover:text-[#3B82F6] hover:decoration-[#3B82F6]"
          >
            Verify on GitHub Releases
          </a>
        </div>
      </div>
    </section>
  )
}
