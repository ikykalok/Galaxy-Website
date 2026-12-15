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
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
          className="retro-btn-secondary inline-flex h-11 items-center gap-2 bg-white px-4"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
          <span>BACK TO HOME</span>
        </a>

        <a
          href={GITHUB_RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="retro-btn-amber inline-flex h-11 items-center gap-1.5 px-4"
        >
          <span>GITHUB RELEASES</span>
          <ExternalLink className="h-4 w-4" strokeWidth={2.5} />
        </a>
      </div>

      <div className="retro-plate mt-6 bg-[#f1eadc] p-6 sm:p-8">
        <span className="inline-block bg-[#d8202a] px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-white">
          OFFICIAL APK DISTRIBUTION
        </span>
        <h1 className="mt-4 font-display text-[36px] uppercase leading-[1.12] tracking-[0.01em] text-[#1b150d] sm:text-[48px] sm:leading-[58px]">
          RELEASES &amp; CHANGELOG
        </h1>
        <p className="mt-2 text-[15px] leading-[25.5px] text-[#1b150d]">
          Automatically synced with GitHub Releases (ikykalok/Galaxy-App). Every
          APK listed here is fetched live from the repository.
        </p>

        {loading && (
          <p className="mt-4 font-mono text-xs font-bold text-[#d8202a]">
            CHECKING GITHUB FOR THE LATEST RELEASES...
          </p>
        )}

        <div className="mt-7 space-y-5">
          {releases.map((rel, idx) => (
            <div
              key={`${rel.version}-${idx}`}
              className={`p-5 ${
                idx === 0
                  ? 'border-2 border-[#1b150d] bg-white shadow-[4px_4px_0px_#1b150d]'
                  : 'retro-card'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#1b150d]">
                    <span className="border border-[#1b150d] bg-[#f1eadc] px-2.5 py-0.5 font-bold">
                      {rel.version}
                    </span>
                    {idx === 0 && (
                      <span className="bg-[#d8202a] px-2 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wide text-white">
                        LATEST
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {rel.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Package className="h-3.5 w-3.5" /> {rel.fileSizeMB}
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[24px] uppercase text-[#1b150d]">
                    {rel.name}
                  </h2>
                </div>

                <a
                  href={rel.downloadUrl}
                  onClick={() => notifyDownload(rel)}
                  className="retro-btn-primary inline-flex h-11 shrink-0 items-center justify-center gap-2 px-5"
                >
                  <Download className="h-4 w-4" strokeWidth={2.5} />
                  <span>DOWNLOAD APK</span>
                </a>
              </div>

              <p className="mt-3 whitespace-pre-line border-t border-[#1b150d]/20 pt-3 text-[15px] leading-[25.5px] text-[#1b150d]">
                {rel.releaseNotes}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.main>
  )
}
