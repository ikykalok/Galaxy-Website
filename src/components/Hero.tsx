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
        className="pointer-events-none absolute -left-24 top-10 hidden h-64 w-64 rounded-full bg-[#4F46E5]/[0.06] blur-3xl md:block"
      />
      <motion.div
        animate={{ y: [0, 12, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute -right-24 top-16 hidden h-64 w-64 rounded-full bg-[#0EA5E9]/[0.06] blur-3xl md:block"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        {/* Live Auto-Updated Version Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#141518]/10 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#141518] shadow-xs backdrop-blur-sm"
        >
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          <span>
            Latest Release • {latest.version} • Free Android APK ({latest.fileSizeMB})
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.06 }}
          className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#141518] sm:text-6xl lg:text-[64px]"
        >
          Your Photos. Your Privacy.{' '}
          <span className="inline-block rounded-2xl border border-[#4F46E5]/20 bg-[#EEF2FF] px-3.5 py-0.5 text-[#4F46E5]">
            Pure Speed.
          </span>
        </motion.h1>

        {/* Crisp 2-line subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.12 }}
          className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#52555E] sm:text-lg"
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
            className="nb-press inline-flex items-center gap-2.5 rounded-full bg-[#141518] px-7 py-3.5 font-display text-sm font-semibold text-white shadow-md hover:bg-[#4F46E5] sm:text-base"
          >
            <Download className="h-4 w-4" strokeWidth={2.25} />
            Download Galaxy APK
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
              {latest.version}
            </span>
          </a>

          <a
            href="#live-demo"
            className="nb-press inline-flex items-center gap-2 rounded-full border border-[#141518]/12 bg-white px-6 py-3.5 font-display text-sm font-semibold text-[#141518] shadow-xs hover:border-[#141518]/25 sm:text-base"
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
            className="nb-press inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#ECFDF5] px-5 py-3.5 font-display text-sm font-semibold text-[#065F46] hover:bg-[#D1FAE5]"
          >
            Changelog
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.25} />
          </a>
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-[#717582]">
          <span>Free &amp; open-source (Apache-2.0) • Android 11+ • Zero ads or trackers</span>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#141518] underline decoration-[#141518]/30 underline-offset-4 hover:decoration-[#4F46E5] hover:text-[#4F46E5]"
          >
            Verify on GitHub Releases
          </a>
        </div>
      </div>
    </section>
  )
}
