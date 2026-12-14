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

const WIDE_BENTO_INDICES = new Set([0, 5, 6, 7, 12, 17])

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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/12 bg-[#FCE7F3] px-4 py-1 text-xs font-bold text-[#111111]">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          18 REAL FEATURES FROM SOURCE
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Packed with Tools. Zero Bloat.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#4B5563] sm:text-base">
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
              className={`soft-pill rounded-full border px-4 py-2 text-xs font-bold sm:text-sm ${
                active
                  ? 'border-[#111111] bg-[#EDE9FE] text-[#111111]'
                  : 'border-[#111111]/12 bg-white text-[#4B5563] hover:border-[#111111]/30 hover:text-[#111111]'
              }`}
            >
              {cat === 'All' ? 'All Features (18)' : cat}
            </button>
          )
        })}
      </div>

      {/* Asymmetric Pastel Bento Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {visibleFeatures.map((feature, idx) => {
            const Icon = ICON_MAP[feature.iconName]
            const isWide =
              selectedCategory === 'All'
                ? WIDE_BENTO_INDICES.has(idx)
                : idx % 3 === 0

            return (
              <motion.article
                layout
                key={feature.id}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  type: 'spring',
                  stiffness: 250,
                  damping: 22,
                  delay: Math.min(idx * 0.025, 0.2),
                }}
                className={`soft-card flex flex-col justify-between rounded-3xl border border-[#111111]/[0.08] p-5 sm:p-7 ${
                  feature.pastel
                } ${isWide ? 'col-span-2' : 'col-span-1'}`}
              >
                <div>
                  <Icon
                    className="h-7 w-7 text-[#111111] sm:h-8 sm:w-8"
                    strokeWidth={1.8}
                  />

                  <h3 className="mt-4 font-display text-base font-bold tracking-tight text-[#111111] sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#374151] sm:text-sm">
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
        className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#111111]/10 bg-[#EDE9FE]/80 p-6 text-center sm:flex-row sm:p-8 sm:text-left"
      >
        <div className="flex items-center gap-4">
          <img
            src="/galaxy-logo.png"
            alt="Galaxy logo"
            width={56}
            height={56}
            loading="lazy"
            className="hidden h-14 w-14 shrink-0 rounded-2xl border border-[#111111]/12 bg-white object-contain p-1 sm:block"
          />
          <div>
            <p className="font-display text-xl font-bold text-[#111111] sm:text-2xl">
              Ready for a cleaner Android gallery?
            </p>
            <p className="mt-1 text-sm font-medium text-[#374151]">
              Grab {latest.version} ({latest.fileSizeMB}) directly from GitHub
              Releases.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={latest.downloadUrl}
            onClick={() => notifyDownload(latest)}
            className="soft-pill inline-flex items-center gap-2 rounded-full border border-[#111111]/15 bg-[#FEF9C3] px-6 py-3 font-display text-sm font-bold text-[#111111]"
          >
            <Download className="h-4 w-4" strokeWidth={2.2} />
            Download APK
          </a>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="soft-pill inline-flex items-center gap-1.5 rounded-full border border-[#111111]/15 bg-white px-5 py-3 font-display text-sm font-bold text-[#111111]"
          >
            Releases
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.2} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
