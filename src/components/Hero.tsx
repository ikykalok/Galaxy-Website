import { motion } from 'framer-motion'
import { ArrowDown, Download, ExternalLink, Sparkles } from 'lucide-react'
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
      className="relative overflow-hidden pt-10 pb-8 sm:pt-14 sm:pb-12"
    >
      {/* Subtle floating geometric decor */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-[8%] top-16 hidden h-12 w-12 rounded-2xl border-[1.5px] border-[#111111] bg-[#E5D9FF] md:block"
      />
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="pointer-events-none absolute right-[9%] top-20 hidden h-10 w-10 rounded-full border-[1.5px] border-[#111111] bg-[#FFD6E4] md:block"
      />

      <div className="mx-auto max-w-4xl px-4 text-center">
        {/* Live Auto-Updated Version Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#E5D9FF] px-4 py-1.5 text-xs font-bold text-[#111111]"
        >
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>
            Latest Release • {latest.version} • Free Android APK ({latest.fileSizeMB})
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.06 }}
          className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#111111] sm:text-6xl lg:text-[64px]"
        >
          Your Photos. Your Privacy.{' '}
          <span className="inline-block rounded-2xl border-[1.5px] border-[#111111] bg-[#FFE566] px-3 py-0.5">
            Pure Speed.
          </span>
        </motion.h1>

        {/* Crisp 2-line subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.12 }}
          className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#444444] sm:text-lg"
        >
          Galaxy is a fast, open-source Android gallery app with on-device AI
          search, a built-in photo editor, 360° panorama viewer, and an
          encrypted media vault.
        </motion.p>

        {/* Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22, delay: 0.18 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href={latest.downloadUrl}
            onClick={() => notifyDownload(latest)}
            className="nb-press inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-7 py-3.5 font-display text-sm font-bold text-[#111111] sm:text-base"
          >
            <Download className="h-4 w-4" strokeWidth={2.5} />
            Download Galaxy APK
            <span className="rounded-full border border-[#111111] bg-white px-2 py-0.5 text-[11px]">
              {latest.version}
            </span>
          </a>

          <a
            href="#live-demo"
            className="nb-press inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-white px-6 py-3.5 font-display text-sm font-bold text-[#111111] sm:text-base"
          >
            Try Virtual App
            <ArrowDown className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <a
            href="/releases"
            onClick={(e) => {
              e.preventDefault()
              onOpenReleases()
            }}
            className="nb-press inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-[#D7F9E9] px-5 py-3.5 font-display text-sm font-bold text-[#111111]"
          >
            Changelog
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
          </a>
        </motion.div>

        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-[#555555]">
          <span>Free &amp; open-source (Apache-2.0) • Android 11+ • Zero ads or trackers</span>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-2 underline-offset-2 hover:text-[#111111]"
          >
            Verify on GitHub Releases
          </a>
        </div>
      </div>
    </section>
  )
}
