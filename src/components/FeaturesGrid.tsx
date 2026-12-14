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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4F46E5]/20 bg-[#EEF2FF] px-4 py-1 text-xs font-semibold text-[#4F46E5]">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2.25} />
          18 Real Features from Source
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#141518] sm:text-5xl">
          Packed with Tools. Zero Bloat.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#52555E] sm:text-base">
          Every feature below is built directly into Galaxy for Android, from
          on-device AI search to 360° panoramas and an encrypted vault.
        </p>
      </motion.div>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {FEATURE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`nb-press relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'text-white'
                  : 'border border-[#141518]/10 bg-white text-[#52555E] hover:border-[#141518]/20 hover:text-[#141518]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="feature-cat-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[#141518] shadow-sm"
                />
              )}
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
                  delay: Math.min(idx * 0.025, 0.2),
                }}
                className="surface-card nb-card-lift flex flex-col justify-between rounded-[22px] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#141518]/8 ${feature.pastel}`}
                    >
                      <Icon className="h-5 w-5 text-[#141518]" strokeWidth={2.1} />
                    </div>
                    <span className="rounded-full border border-[#141518]/8 bg-[#F3F2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#52555E]">
                      {feature.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#141518]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#52555E]">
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
        className="mt-12 flex flex-col items-center justify-between gap-5 rounded-[26px] border-[1.5px] border-[#111111] bg-[#E5D9FF] p-6 text-center sm:flex-row sm:p-8 sm:text-left"
      >
        <div className="flex items-center gap-4">
          <img
            src="/galaxy-logo.png"
            alt="Galaxy logo"
            className="hidden h-14 w-14 shrink-0 rounded-2xl border-[1.5px] border-[#111111] object-contain sm:block"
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
            className="nb-press inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111111] bg-[#FFE566] px-6 py-3 font-display text-sm font-bold text-[#111111]"
          >
            <Download className="h-4 w-4" strokeWidth={2.5} />
            Download APK
          </a>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="nb-press inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#111111] bg-white px-5 py-3 font-display text-sm font-bold text-[#111111]"
          >
            Releases
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
