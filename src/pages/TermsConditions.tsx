import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, FileText, Scale, Wrench } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_APP_REPO_URL } from '../hooks/useLatestRelease'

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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.24 }}
      className="mx-auto w-full max-w-4xl px-5 pt-10 pb-16 sm:px-8"
    >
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

      <div className="mt-7 rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-7 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
            Last Updated: December 2026
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/16" />
        </div>

        <h1 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Simple, transparent terms for using the Galaxy Android app and this
          official download website.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {terms.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#2B3325]/14 bg-[#E5E8CE]/70 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2B3325]/40 bg-[#ECEFD9]">
                  <Icon className="h-4 w-4 text-[#2B3325]" strokeWidth={1.5} />
                </div>
                <h2 className="mt-4 font-display text-lg font-medium text-[#2B3325]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6D56]">
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#2B3325]/14 bg-[#E5E8CE]/60 p-6">
          <p className="font-display text-sm font-medium text-[#2B3325]">
            Support &amp; Issue Reporting
          </p>
          <p className="mt-1 text-sm text-[#5F6D56]">
            Need help or want to report a bug? Visit the{' '}
            <a
              href={GITHUB_APP_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#2B3325] underline decoration-[#2B3325]/35 underline-offset-4"
            >
              Galaxy GitHub Repository
            </a>
            .
          </p>
        </div>
      </div>
    </motion.main>
  )
}
