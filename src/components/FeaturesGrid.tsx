import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Cast,
  CheckSquare,
  Compass,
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
      className="mx-auto mt-24 w-full max-w-7xl scroll-mt-24 px-5 sm:mt-28 sm:px-8 lg:px-12"
    >
      {/* Editorial Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="mx-auto flex max-w-xs items-center justify-center gap-3">
          <span className="h-px flex-1 bg-[#2B3325]/20" />
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
            18 Built-In Tools
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/20" />
        </div>
        <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Packed with Tools. Zero Bloat.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Every feature below is built directly into Galaxy for Android, from
          on-device AI search to 360° panoramas and an encrypted vault.
        </p>
      </motion.div>

      {/* Filter Pills */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
        {FEATURE_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`sage-press rounded-full border px-4 py-2 text-xs font-normal transition-colors sm:text-sm ${
                active
                  ? 'border-[#3F5036] bg-[#3F5036] text-[#F1F3E2]'
                  : 'border-[#2B3325]/25 bg-transparent text-[#2B3325] hover:border-[#2B3325] hover:bg-[#ECEFD9]'
              }`}
            >
              {cat === 'All' ? 'All Features (18)' : cat}
            </button>
          )
        })}
      </div>

      {/* 18 Feature Cards Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleFeatures.map((feature, idx) => {
            const Icon = ICON_MAP[feature.iconName]
            return (
              <motion.article
                layout
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.025, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="sage-card-lift flex flex-col justify-between rounded-2xl border border-[#2B3325]/14 bg-[#ECEFD9] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2B3325]/45 bg-[#E5E8CE]/60">
                      <Icon
                        className="h-4 w-4 text-[#2B3325]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <span className="rounded-full border border-[#2B3325]/16 bg-[#E5E8CE]/70 px-3 py-0.5 text-[11px] font-normal text-[#5F6D56]">
                      {feature.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-medium tracking-[-0.015em] text-[#2B3325]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F6D56]">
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
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-7 text-center sm:flex-row sm:p-9 sm:text-left"
      >
        <div className="flex items-center gap-4">
          <img
            src="/galaxy-logo.png"
            alt="Galaxy Android Gallery logo"
            width={52}
            height={52}
            loading="lazy"
            className="hidden h-13 w-13 shrink-0 rounded-2xl border border-[#2B3325]/20 object-contain sm:block"
          />
          <div>
            <p className="font-display text-xl font-normal tracking-[-0.02em] text-[#2B3325] sm:text-2xl">
              Ready for a calmer Android gallery?
            </p>
            <p className="mt-1 text-sm text-[#5F6D56]">
              {latest.hasApk
                ? `Download ${latest.version} (${latest.fileSizeMB}) directly from GitHub Releases.`
                : 'Follow ikykalok/Galaxy-App on GitHub for the first official APK release.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={latest.downloadUrl}
            target={latest.hasApk ? undefined : '_blank'}
            rel={latest.hasApk ? undefined : 'noreferrer'}
            onClick={() => notifyDownload(latest)}
            className="sage-press group inline-flex items-center gap-3 rounded-full bg-[#3F5036] px-6 py-3 text-sm font-medium text-[#F1F3E2] hover:bg-[#314029]"
          >
            <span>{latest.hasApk ? 'Download APK' : 'APK Coming Soon'}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.6}
            />
          </a>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="sage-press inline-flex items-center gap-1.5 rounded-full border border-[#2B3325] px-5 py-3 text-sm font-normal text-[#2B3325] hover:bg-[#3F5036] hover:border-[#3F5036] hover:text-[#F1F3E2]"
          >
            <span>Releases</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
