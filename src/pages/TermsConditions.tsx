import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, FileText, Scale, Wrench } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'
import { OSWindow } from '../components/OSWindow'
import { PixelDocIcon } from '../components/PixelIcons'

export function TermsConditions({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void
}) {
  const terms = [
    {
      title: '1. Open-Source License & Free Use',
      icon: CheckCircle2,
      body: 'Galaxy is provided free of charge for personal and non-commercial Android use under its open-source Apache-2.0 license. You may download, install, and inspect the source code freely.',
    },
    {
      title: '2. Official APK Distribution',
      icon: FileText,
      body: 'Official APK builds are distributed exclusively through our GitHub Releases repository (ikykalok/Galaxy-App) and linked automatically on this website. Avoid third-party re-uploads.',
    },
    {
      title: '3. User Responsibility & Backups',
      icon: Wrench,
      body: 'You are solely responsible for the media you manage, edit, lock in the Encrypted Vault, or permanently delete from Trash. Always keep backups of irreplaceable photos and videos.',
    },
    {
      title: '4. Disclaimer of Warranties',
      icon: Scale,
      body: 'Galaxy is provided "as is" without warranties of any kind. While we test every release carefully, the developer is not liable for device-specific incompatibilities or accidental data loss.',
    },
  ]

  return (
    <motion.main
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.24 }}
      className="mx-auto w-full max-w-4xl px-4 pt-10 pb-8"
    >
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

      <div className="mt-6">
        <OSWindow
          title="TERMS_AND_LICENSE.TXT — APACHE-2.0"
          badge="OPEN SOURCE"
          icon={<PixelDocIcon className="h-4 w-4" />}
        >
          <span className="inline-block border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.04em] text-[#FFFBF2]">
            LAST UPDATED: DECEMBER 2026
          </span>
          <h1 className="mt-4 font-pixel text-[24px] uppercase leading-[1.28] text-[#1E1410] sm:text-[34px]">
            TERMS &amp; CONDITIONS
          </h1>
          <p className="mt-2 font-mono-os text-[13px] leading-[22px] text-[#6B5649] sm:text-[14px]">
            Simple, transparent terms for using the Galaxy Android app and this
            official download website.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {terms.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="retro-card p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center border-2 border-[#1E1410] bg-[#FAF3E6]">
                    <Icon className="h-5 w-5 text-[#1E1410]" strokeWidth={2.2} />
                  </div>
                  <h2 className="mt-4 font-pixel text-[15px] uppercase text-[#1E1410]">
                    {item.title}
                  </h2>
                  <p className="mt-2 font-mono-os text-[13px] leading-[21px] text-[#1E1410]">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-6 border-2 border-[#1E1410] bg-[#FFFBF2] p-5">
            <p className="font-pixel text-[14px] uppercase text-[#1E1410]">
              SUPPORT &amp; ISSUE REPORTING
            </p>
            <p className="mt-1.5 font-mono-os text-[13px] leading-[21px] text-[#1E1410]">
              Need help or want to report a bug? Visit the{' '}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#6E1D2B] underline decoration-2 underline-offset-2"
              >
                Galaxy GitHub Repository
              </a>
              .
            </p>
          </div>
        </OSWindow>
      </div>
    </motion.main>
  )
}
