import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Cast,
  CheckSquare,
  Compass,
  Download,
  ExternalLink,
  EyeOff,
  Film,
  FolderKanban,
  Heart,
  Images,
  Info,
  Lock,
  MapPin,
  Palette,
  PlayCircle,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react'
import {
  FEATURE_CATEGORIES,
  type FeatureCategory,
  GALAXY_FEATURES,
  type GalaxyFeature,
} from '../data/features'
import { GITHUB_RELEASES_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'

const ICON_MAP: Record<GalaxyFeature['iconName'], React.ElementType> = {
  Images,
  Compass,
  PlayCircle,
  Cast,
  Sparkles,
  MapPin,
  Search,
  Palette,
  FolderKanban,
  Lock,
  SlidersHorizontal,
  Film,
  Info,
  Trash2,
  Heart,
  CheckSquare,
  Zap,
  EyeOff,
}

export function FeaturesGrid({ latest }: { latest: ReleaseInfo }) {
  const [selectedCategory, setSelectedCategory] =
    useState<FeatureCategory>('All')
  const { notifyDownload } = useAppToast()

  const visibleFeatures =
    selectedCategory === 'All'
      ? GALAXY_FEATURES
      : GALAXY_FEATURES.filter((f) => f.category === selectedCategory)

  return (
    <section
      id="features"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pt-12 lg:pt-[88px]"
    >
      <div className="border-t-2 border-[#1b150d] pt-12 lg:pt-[88px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.2 }}
          className="text-center"
        >
          <span className="inline-block bg-[#d8202a] px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-white">
            18 REAL FEATURES FROM SOURCE
          </span>
          <h2 className="mt-4 font-display text-[36px] uppercase leading-[1.15] tracking-[0.01em] text-[#1b150d] sm:text-[48px] sm:leading-[58px] sm:tracking-[0.48px]">
            PACKED WITH TOOLS. <span className="text-[#d8202a]">ZERO BLOAT.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-[25.5px] text-[#1b150d]">
            Every feature below is built directly into Galaxy for Android, from
            on-device AI search to 360° panoramas and an encrypted vault.
          </p>
        </motion.div>

        {/* Rectangular Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {FEATURE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${
                  active
                    ? 'border-2 border-[#1b150d] bg-[#d8202a] text-white shadow-[3px_3px_0px_#1b150d]'
                    : 'border border-[#1b150d] bg-transparent text-[#1b150d] hover:bg-[#1b150d] hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Features (18)' : cat}
              </button>
            )
          })}
        </div>

        {/* Editorial Paper-Panel Card Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleFeatures.map((feature, idx) => {
              const Icon = ICON_MAP[feature.iconName]
              return (
                <motion.article
                  layout
                  key={feature.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.18,
                    delay: Math.min(idx * 0.02, 0.16),
                  }}
                  className="retro-card group flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[#1b150d]/25 pb-3">
                      <Icon
                        className="h-6 w-6 text-[#1b150d] transition-colors group-hover:text-[#d8202a]"
                        strokeWidth={2}
                      />
                      <span className="border border-[#1b150d] bg-white px-2 py-0.5 font-mono text-[11px] uppercase text-[#1b150d]">
                        {feature.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[24px] uppercase leading-[29px] tracking-[0.24px] text-[#1b150d]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-[#1b150d]/90">
                      {feature.summary}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Mid-Page Editorial CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.2 }}
          className="retro-plate mt-12 flex flex-col items-center justify-between gap-5 bg-[#f4aa00] p-6 text-center sm:flex-row sm:p-8 sm:text-left"
        >
          <div className="flex items-center gap-4">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy logo"
              width={56}
              height={56}
              loading="lazy"
              className="hidden h-14 w-14 shrink-0 border-2 border-[#1b150d] bg-white object-contain p-1 sm:block"
            />
            <div>
              <p className="font-display text-[24px] uppercase leading-[29px] tracking-[0.24px] text-[#1b150d] sm:text-[32px] sm:leading-[38px]">
                READY FOR A CLEANER ANDROID GALLERY?
              </p>
              <p className="mt-1 font-mono text-[12px] text-[#1b150d]">
                RELEASE {latest.version} ({latest.fileSizeMB}) • DIRECT FROM
                GITHUB RELEASES
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="retro-btn-primary inline-flex h-11 items-center gap-2 px-5"
            >
              <Download className="h-4 w-4" strokeWidth={2.5} />
              <span>DOWNLOAD APK</span>
            </a>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="retro-btn-secondary inline-flex h-11 items-center gap-1.5 bg-white px-5"
            >
              <span>RELEASES</span>
              <ExternalLink className="h-4 w-4" strokeWidth={2.5} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
