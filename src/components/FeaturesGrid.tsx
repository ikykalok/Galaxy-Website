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
import { OSWindow } from './OSWindow'
import { PixelSparkleIcon } from './PixelIcons'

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
    <div id="features" className="scroll-mt-20">
      <OSWindow
        title="FEATURES.EXE — 18 CORE MODULES"
        badge="ZERO BLOAT"
        icon={<PixelSparkleIcon className="h-4 w-4" />}
      >
        {/* Header */}
        <div className="text-center">
          <span className="inline-block border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.05em] text-[#FFFBF2]">
            18 REAL FEATURES FROM SOURCE
          </span>
          <h2 className="mt-3.5 font-pixel text-[24px] uppercase leading-[1.3] text-[#1E1410] sm:text-[32px]">
            PACKED WITH TOOLS.{' '}
            <span className="text-[#6E1D2B]">ZERO BLOAT.</span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl font-mono-os text-[13px] leading-[22px] text-[#1E1410] sm:text-[14px]">
            Every feature below is built directly into Galaxy for Android, from
            on-device AI search to 360° panoramas and an encrypted vault.
          </p>
        </div>

        {/* Pixel Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {FEATURE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`border-2 border-[#1E1410] px-3 py-1.5 font-pixel text-[11px] uppercase tracking-[0.04em] transition-colors ${
                  active
                    ? 'bg-[#6E1D2B] text-[#FFFBF2]'
                    : 'bg-[#FFFBF2] text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FFFBF2]'
                }`}
              >
                {cat === 'All' ? 'All Features (18)' : cat}
              </button>
            )
          })}
        </div>

        {/* Pixel Card Grid */}
        <motion.div
          layout
          className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleFeatures.map((feature, idx) => {
              const Icon = ICON_MAP[feature.iconName]
              return (
                <motion.article
                  layout
                  key={feature.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.16,
                    delay: Math.min(idx * 0.02, 0.14),
                  }}
                  className="retro-card group flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b-2 border-[#1E1410]/20 pb-2.5">
                      <Icon
                        className="h-5 w-5 text-[#1E1410] transition-colors group-hover:text-[#6E1D2B]"
                        strokeWidth={2.2}
                      />
                      <span className="border border-[#1E1410] bg-[#FAF3E6] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#1E1410]">
                        {feature.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-pixel text-[15px] uppercase leading-[21px] text-[#1E1410]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 font-mono-os text-[13px] leading-[20px] text-[#6B5649]">
                      {feature.summary}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Mid-Page Retro CTA Banner */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-2 border-[#1E1410] bg-[#FFFBF2] p-5 text-center shadow-[3px_3px_0px_#1E1410] sm:flex-row sm:p-6 sm:text-left">
          <div className="flex items-center gap-4">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy logo"
              width={48}
              height={48}
              loading="lazy"
              className="pixelated hidden h-12 w-12 shrink-0 border-2 border-[#1E1410] bg-white object-contain p-1 sm:block"
            />
            <div>
              <p className="font-pixel text-[16px] uppercase leading-[22px] text-[#1E1410] sm:text-[20px]">
                READY FOR A CLEANER ANDROID GALLERY?
              </p>
              <p className="mt-1 font-mono text-[11px] font-bold text-[#6B5649]">
                RELEASE {latest.version} ({latest.fileSizeMB}) • DIRECT FROM
                GITHUB RELEASES
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={latest.downloadUrl}
              onClick={() => notifyDownload(latest)}
              className="os-btn-crimson inline-flex items-center gap-2 px-4 py-2.5"
            >
              <Download className="h-4 w-4" strokeWidth={2.5} />
              <span>DOWNLOAD APK</span>
            </a>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="os-btn-gold inline-flex items-center gap-1.5 px-4 py-2.5"
            >
              <span>RELEASES</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </OSWindow>
    </div>
  )
}
