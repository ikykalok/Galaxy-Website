import { motion } from 'framer-motion'
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react'
import { type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'

const HERO_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    line1: '100% Offline',
    line2: 'Privacy',
  },
  {
    icon: Sparkles,
    line1: 'Zero Ads',
    line2: '& Trackers',
  },
  {
    icon: Layers,
    line1: 'Fast Smooth',
    line2: 'Experience',
  },
]

const PREVIEW_THUMBNAILS = [
  'bg-[#DCE0C3]',
  'bg-[#789575]/35',
  'bg-[#3F5036]/25',
  'bg-[#C8D0B0]',
  'bg-[#789575]/45',
  'bg-[#DCE0C3]',
  'bg-[#B9C5A2]',
  'bg-[#789575]/25',
  'bg-[#3F5036]/20',
]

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
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1.25fr_0.8fr] lg:gap-8">
          {/* Left Column — Editorial Intro & Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 text-left lg:order-1"
          >
            {/* Micro-eyebrow with extending hairline */}
            <div className="flex items-center gap-4">
              <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.18em] text-[#2B3325]">
                A Modern Android Gallery
              </span>
              <span className="h-px flex-1 bg-[#2B3325]/25" />
            </div>

            {/* Airy 2-line Editorial Headline */}
            <h1 className="mt-6 font-display text-4xl font-light leading-[1.12] tracking-[-0.03em] text-[#2B3325] sm:text-5xl xl:text-[54px]">
              Private. Fast.
              <br />
              Photo Gallery.
            </h1>

            {/* Calm Muted Olive Description */}
            <p className="mt-5 max-w-sm text-[15px] leading-[1.65] text-[#5F6D56] sm:text-base">
              Fast, open-source Android gallery with on-device AI search, a
              built-in photo editor, and an encrypted vault.
            </p>

            {/* Primary Filled Olive Pill + Secondary Text Link */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {latest.hasApk ? (
                <a
                  href={latest.downloadUrl}
                  onClick={() => notifyDownload(latest)}
                  className="sage-press group inline-flex items-center gap-4 rounded-full bg-[#3F5036] px-7 py-3.5 text-sm font-medium text-[#F1F3E2] hover:bg-[#314029]"
                >
                  <span>Download Galaxy ({latest.version})</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </a>
              ) : (
                <a
                  href="/releases"
                  onClick={(e) => {
                    e.preventDefault()
                    notifyDownload(latest)
                    onOpenReleases()
                  }}
                  className="sage-press group inline-flex items-center gap-4 rounded-full bg-[#3F5036] px-7 py-3.5 text-sm font-medium text-[#F1F3E2] hover:bg-[#314029]"
                >
                  <span>APK Coming Soon</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </a>
              )}

              <a
                href="#live-demo"
                className="text-sm font-normal text-[#2B3325] underline decoration-[#2B3325]/35 underline-offset-4 transition-colors hover:decoration-[#2B3325]"
              >
                Explore Demo
              </a>
            </div>

            {/* Clean Factual Microcopy */}
            <p className="mt-5 text-xs text-[#5F6D56]">
              Free &amp; open-source (Apache-2.0) • Android 11+ • Zero ads or
              trackers
            </p>
          </motion.div>

          {/* Center Column — Monumental Stacked Sage Type + Overlapping Phone Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
            className="order-1 relative flex items-center justify-center py-4 lg:order-2 lg:py-0"
          >
            {/* Giant Stacked Condensed Background Typography */}
            <div
              aria-hidden="true"
              className="font-condensed select-none text-center uppercase text-[#789575] leading-[0.86] tracking-[-0.01em] text-[84px] sm:text-[124px] lg:text-[118px] xl:text-[142px]"
            >
              <div>GALAXY</div>
              <div>PHOTO</div>
              <div>GALLERY</div>
            </div>

            {/* Overlapping Minimal Phone Showcase with Soft Ground Shadow */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="pointer-events-auto relative w-[188px] sm:w-[218px] lg:w-[212px]">
                {/* Soft Organic Ground Shadow */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 left-1/2 h-6 w-[88%] -translate-x-1/2 rounded-full bg-[#2B3325]/25 blur-xl"
                />

                {/* Minimal Phone Frame */}
                <a
                  href="#live-demo"
                  aria-label="Open interactive Galaxy virtual phone demo"
                  className="block rounded-[32px] border border-[#2B3325]/30 bg-[#2B3325] p-2 shadow-[0_24px_48px_rgba(43,51,37,0.18)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden rounded-[24px] bg-[#E5E8CE] p-3">
                    {/* Phone Header */}
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#2B3325]/12">
                      <div className="flex items-center gap-2">
                        <img
                          src="/galaxy-logo.png"
                          alt="Galaxy App Icon"
                          width={20}
                          height={20}
                          className="h-5 w-5 rounded-md object-contain"
                        />
                        <span className="font-display text-xs font-medium text-[#2B3325]">
                          Galaxy
                        </span>
                      </div>
                      <span className="rounded-full border border-[#2B3325]/25 px-2 py-0.5 text-[9px] font-medium text-[#3F5036]">
                        {latest.hasApk ? latest.version : 'Offline AI'}
                      </span>
                    </div>

                    {/* Minimal Photo Grid Preview */}
                    <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                      {PREVIEW_THUMBNAILS.map((tone, i) => (
                        <div
                          key={i}
                          className={`aspect-square rounded-lg border border-[#2B3325]/10 ${tone}`}
                        />
                      ))}
                    </div>

                    {/* Phone Footer Pill */}
                    <div className="mt-3 flex items-center justify-between rounded-full bg-[#3F5036] px-3 py-1.5 text-[10px] font-medium text-[#F1F3E2]">
                      <span>Try Live Demo</span>
                      <span>→</span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column — 3 Minimal Stacked Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="order-3 lg:pl-4"
          >
            <div className="divide-y divide-[#2B3325]/16">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.line1}
                    className="flex items-center gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2B3325]">
                      <Icon
                        className="h-4 w-4 text-[#2B3325]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="text-sm font-normal leading-snug text-[#2B3325]">
                      <div>{item.line1}</div>
                      <div>{item.line2}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
