import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  Package,
} from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import {
  GITHUB_APP_REPO_URL,
  GITHUB_RELEASES_URL,
  type ReleaseInfo,
} from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'

export function ReleasesPage({
  releases,
  loading,
  onNavigate,
}: {
  releases: ReleaseInfo[]
  loading: boolean
  onNavigate: (path: RoutePath) => void
}) {
  const { notifyDownload } = useAppToast()

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.24 }}
      className="mx-auto w-full max-w-4xl px-5 pt-10 pb-16 sm:px-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="sage-press inline-flex items-center gap-2 rounded-full border border-[#2B3325]/30 bg-[#ECEFD9] px-5 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          <span>Back to Home</span>
        </a>

        <a
          href={GITHUB_RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="sage-press inline-flex items-center gap-1.5 rounded-full border border-[#2B3325]/30 bg-[#ECEFD9] px-5 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325] sm:text-sm"
        >
          <span>GitHub Releases</span>
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </div>

      <div className="mt-7 rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
            ikykalok/Galaxy-App
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/16" />
        </div>

        <h1 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Releases &amp; Changelog
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Automatically synced with GitHub Releases. Every Android APK
          published to{' '}
          <a
            href={GITHUB_APP_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-[#2B3325] underline decoration-[#2B3325]/35 underline-offset-4"
          >
            ikykalok/Galaxy-App
          </a>{' '}
          appears here live.
        </p>

        {loading && (
          <p className="mt-6 text-xs font-medium text-[#5F6D56]">
            Checking GitHub for the latest releases...
          </p>
        )}

        {!loading && releases.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#2B3325]/16 bg-[#E5E8CE]/70 p-7 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#2B3325]/40 bg-[#ECEFD9]">
                  <Clock className="h-5 w-5 text-[#2B3325]" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="inline-block rounded-full border border-[#2B3325]/25 bg-[#DCE0C3] px-3 py-0.5 text-[11px] font-medium text-[#2B3325]">
                    Upcoming
                  </span>
                  <h2 className="mt-2.5 font-display text-xl font-normal text-[#2B3325]">
                    First Release Coming Soon
                  </h2>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[#5F6D56]">
                    No APK has been published to{' '}
                    <span className="font-medium text-[#2B3325]">
                      ikykalok/Galaxy-App
                    </span>{' '}
                    yet. As soon as the first release is uploaded, all download
                    buttons across this website will switch to direct APK
                    downloads automatically.
                  </p>
                </div>
              </div>

              <a
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="sage-press group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#3F5036] px-6 py-3 text-xs font-medium text-[#F1F3E2] hover:bg-[#314029] sm:text-sm"
              >
                <span>Open GitHub Releases</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {releases.map((rel, idx) => (
              <div
                key={`${rel.version}-${idx}`}
                className={`rounded-2xl border p-6 ${
                  idx === 0
                    ? 'border-[#3F5036]/35 bg-[#E5E8CE]/80'
                    : 'border-[#2B3325]/14 bg-[#E5E8CE]/45'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-[#2B3325]/30 bg-[#ECEFD9] px-3 py-0.5 font-display text-xs font-medium text-[#2B3325]">
                        {rel.version}
                      </span>
                      {idx === 0 && (
                        <span className="rounded-full bg-[#3F5036] px-3 py-0.5 text-[11px] font-medium text-[#F1F3E2]">
                          Latest
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs text-[#5F6D56]">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {rel.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#5F6D56]">
                        <Package className="h-3.5 w-3.5" strokeWidth={1.5} />
                        {rel.fileSizeMB}
                      </span>
                    </div>
                    <h2 className="mt-2.5 font-display text-xl font-normal text-[#2B3325]">
                      {rel.name}
                    </h2>
                  </div>

                  <a
                    href={rel.downloadUrl}
                    onClick={() => notifyDownload(rel)}
                    className="sage-press group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#3F5036] px-6 py-2.5 text-xs font-medium text-[#F1F3E2] hover:bg-[#314029] sm:text-sm"
                  >
                    <span>Download APK</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </a>
                </div>

                {rel.releaseNotes && (
                  <p className="mt-4 whitespace-pre-line border-t border-[#2B3325]/12 pt-4 text-sm leading-relaxed text-[#5F6D56]">
                    {rel.releaseNotes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.main>
  )
}
