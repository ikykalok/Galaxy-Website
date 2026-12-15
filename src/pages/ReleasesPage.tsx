import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Download, ExternalLink, Package } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_RELEASES_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import { OSWindow } from '../components/OSWindow'
import { PixelPackageIcon } from '../components/PixelIcons'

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

      <div className="mt-6">
        <OSWindow
          title="RELEASES.EXE — OFFICIAL APK DISTRIBUTION"
          badge="LIVE SYNC"
          icon={<PixelPackageIcon className="h-4 w-4" />}
        >
          <span className="inline-block border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.04em] text-[#FFFBF2]">
            OFFICIAL APK DISTRIBUTION
          </span>
          <h1 className="mt-4 font-pixel text-[24px] uppercase leading-[1.28] text-[#1E1410] sm:text-[34px]">
            RELEASES &amp; CHANGELOG
          </h1>
          <p className="mt-2 font-mono-os text-[13px] leading-[22px] text-[#6B5649] sm:text-[14px]">
            Automatically synced with GitHub Releases (ikykalok/Galaxy-App). Every
            APK listed here is fetched live from the repository.
          </p>

          {loading && (
            <p className="mt-4 font-mono text-xs font-bold text-[#6E1D2B]">
              CHECKING GITHUB FOR THE LATEST RELEASES...
            </p>
          )}

          <div className="mt-7 space-y-5">
            {releases.map((rel, idx) => (
              <div
                key={`${rel.version}-${idx}`}
                className={`p-5 ${
                  idx === 0
                    ? 'border-2 border-[#1E1410] bg-[#FFFBF2] shadow-[3px_3px_0px_#1E1410]'
                    : 'retro-card'
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#1E1410]">
                      <span className="border border-[#1E1410] bg-[#FAF3E6] px-2.5 py-0.5 font-bold">
                        {rel.version}
                      </span>
                      {idx === 0 && (
                        <span className="border border-[#1E1410] bg-[#6E1D2B] px-2 py-0.5 font-pixel text-[9px] uppercase text-[#FFFBF2]">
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
                    <h2 className="mt-2.5 font-pixel text-[18px] uppercase text-[#1E1410]">
                      {rel.name}
                    </h2>
                  </div>

                  <a
                    href={rel.downloadUrl}
                    onClick={() => notifyDownload(rel)}
                    className="os-btn-crimson inline-flex shrink-0 items-center justify-center gap-2 px-4 py-2.5"
                  >
                    <Download className="h-4 w-4" strokeWidth={2.5} />
                    <span>DOWNLOAD APK</span>
                  </a>
                </div>

                <p className="mt-3 whitespace-pre-line border-t-2 border-[#1E1410]/15 pt-3 font-mono-os text-[13px] leading-[22px] text-[#1E1410]">
                  {rel.releaseNotes}
                </p>
              </div>
            ))}
          </div>
        </OSWindow>
      </div>
    </motion.main>
  )
}
