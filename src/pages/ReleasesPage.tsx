import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Download, ExternalLink, Package } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_RELEASES_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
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
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.24 }}
      className="mx-auto w-full max-w-4xl px-4 pt-10 pb-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="nb-press inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-5 py-2.5 font-display text-xs font-bold text-[#111111] nb-shadow-sm sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
          Back to Home
        </button>

        <a
          href={GITHUB_RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="nb-press inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#E5D9FF] px-4 py-2.5 font-display text-xs font-bold text-[#111111] nb-shadow-sm"
        >
          GitHub Releases
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={2.5} />
        </a>
      </div>

      <div className="mt-6 rounded-[28px] border-[2.5px] border-[#111111] bg-[#FFFDF7] p-6 nb-shadow-md sm:p-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Releases & Changelog
        </h1>
        <p className="mt-2 text-sm font-medium text-[#444444] sm:text-base">
          Automatically synced with GitHub Releases. Every APK listed here is
          fetched live from the repository.
        </p>

        {loading && (
          <p className="mt-4 text-xs font-bold text-[#555555]">
            Checking GitHub for the latest releases...
          </p>
        )}

        <div className="mt-7 space-y-5">
          {releases.map((rel, idx) => (
            <div
              key={`${rel.version}-${idx}`}
              className={`rounded-[22px] border-[2.5px] border-[#111111] p-5 nb-shadow ${
                idx === 0 ? 'bg-[#FFF3B0]' : 'bg-white'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border-2 border-[#111111] bg-white px-3 py-0.5 font-display text-xs font-bold text-[#111111]">
                      {rel.version}
                    </span>
                    {idx === 0 && (
                      <span className="rounded-full border border-[#111111] bg-[#D7F9E9] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]">
                        Latest
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#444444]">
                      <Calendar className="h-3.5 w-3.5" /> {rel.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#444444]">
                      <Package className="h-3.5 w-3.5" /> {rel.fileSizeMB}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#111111]">
                    {rel.name}
                  </h2>
                </div>

                <a
                  href={rel.downloadUrl}
                  onClick={() => notifyDownload(rel)}
                  className="nb-press inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#111111] bg-[#FFE566] px-5 py-2.5 font-display text-xs font-bold text-[#111111] nb-shadow-sm sm:text-sm"
                >
                  <Download className="h-4 w-4" strokeWidth={2.5} />
                  Download APK
                </a>
              </div>

              <p className="mt-3 whitespace-pre-line text-sm font-medium leading-relaxed text-[#222222]/85">
                {rel.releaseNotes}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.main>
  )
}
