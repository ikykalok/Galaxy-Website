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
      className="mx-auto mt-20 w-full max-w-6xl scroll-mt-28 px-4 sm:mt-24"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#FFD6E4] px-4 py-1 text-xs font-bold text-[#111111] nb-shadow-sm">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
          18 REAL FEATURES FROM SOURCE
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Packed with Tools. Zero Bloat.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#444444] sm:text-base">
          Every feature below is built directly into Galaxy for Android — from
          on-device AI search to 360° panoramas and an encrypted vault.
        </p>
      </motion.div>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        {FEATURE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`nb-press rounded-full border-2 border-[#111111] px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                active
                  ? 'bg-[#FFE566] text-[#111111] nb-shadow-sm'
                  : 'bg-white text-[#111111]/80 hover:bg-[#FFF3B0]'
              }`}
            >
              {cat === 'All' ? 'All Features (18)' : cat}
            </button>
          )
        })}
      </div>

      {/* 18 Feature Boxes Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleFeatures.map((feature, idx) => {
            const Icon = ICON_MAP[feature.iconName]
            return (
              <motion.article
                layout
                key={feature.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  type: 'spring',
                  stiffness: 250,
                  damping: 22,
                  delay: Math.min(idx * 0.03, 0.25),
                }}
                className={`nb-card-lift flex flex-col justify-between rounded-[22px] border-[2.5px] border-[#111111] p-5 nb-shadow ${feature.pastel}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#111111] bg-white nb-shadow-sm">
                      <Icon className="h-5 w-5 text-[#111111]" strokeWidth={2.4} />
                    </div>
                    <span className="rounded-full border border-[#111111] bg-white/80 px-2.5 py-0.5 text-[10px] font-bold text-[#111111]">
                      {feature.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#111111]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#222222]/85">
                    {feature.summary}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Mid-Page Download CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
        className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[26px] border-[2.5px] border-[#111111] bg-[#E5D9FF] p-6 text-center nb-shadow-md sm:flex-row sm:p-8 sm:text-left"
      >
        <div className="flex items-center gap-4">
          <img
            src="/galaxy-logo.png"
            alt="Galaxy logo"
            className="hidden h-14 w-14 shrink-0 rounded-2xl border-[2.5px] border-[#111111] object-cover nb-shadow-sm sm:block"
          />
          <div>
            <p className="font-display text-xl font-bold text-[#111111] sm:text-2xl">
              Ready for a cleaner Android gallery?
            </p>
            <p className="mt-1 text-sm font-medium text-[#222222]/85">
              Grab {latest.version} ({latest.fileSizeMB}) directly from GitHub
              Releases.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={latest.downloadUrl}
            onClick={() => notifyDownload(latest)}
            className="nb-press inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#111111] bg-[#FFE566] px-6 py-3 font-display text-sm font-bold text-[#111111] nb-shadow"
          >
            <Download className="h-4 w-4" strokeWidth={2.5} />
            Download APK
          </a>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="nb-press inline-flex items-center gap-1.5 rounded-full border-[2.5px] border-[#111111] bg-white px-5 py-3 font-display text-sm font-bold text-[#111111] nb-shadow"
          >
            Releases
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
