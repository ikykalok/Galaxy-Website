import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle2, FileText, Scale, Wrench } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'

export function TermsConditions({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void
}) {
  const terms = [
    {
      title: '1. Open-Source License & Free Use',
      icon: CheckCircle2,
      pastel: 'bg-[#FFF3B0]',
      body: 'Galaxy is provided free of charge for personal and non-commercial Android use under its open-source Apache-2.0 license. You may download, install, and inspect the source code freely.',
    },
    {
      title: '2. Official APK Distribution',
      icon: FileText,
      pastel: 'bg-[#D6EEFF]',
      body: 'Official APK builds are distributed exclusively through our GitHub Releases repository (ikykalok/Galaxy-Website-And-APK) and linked automatically on this website. Avoid third-party re-uploads.',
    },
    {
      title: '3. User Responsibility & Backups',
      icon: Wrench,
      pastel: 'bg-[#E5D9FF]',
      body: 'You are solely responsible for the media you manage, edit, lock in the Encrypted Vault, or permanently delete from Trash. Always keep backups of irreplaceable photos and videos.',
    },
    {
      title: '4. Disclaimer of Warranties',
      icon: Scale,
      pastel: 'bg-[#FFD6E4]',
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
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="nb-press inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-white px-5 py-2.5 font-display text-xs font-bold text-[#111111] nb-shadow-sm sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
        Back to Home
      </button>

      <div className="mt-6 rounded-[28px] border-[2.5px] border-[#111111] bg-[#FFFDF7] p-6 nb-shadow-md sm:p-8">
        <span className="inline-block rounded-full border-2 border-[#111111] bg-[#FFF3B0] px-3.5 py-1 text-xs font-bold text-[#111111]">
          LAST UPDATED: DECEMBER 2026
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Terms & Conditions
        </h1>
        <p className="mt-2 text-sm font-medium text-[#444444] sm:text-base">
          Simple, transparent terms for using the Galaxy Android app and this
          official download website.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {terms.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`rounded-[22px] border-[2.5px] border-[#111111] p-5 nb-shadow ${item.pastel}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-white">
                  <Icon className="h-5 w-5 text-[#111111]" strokeWidth={2.4} />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#111111]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#222222]/90">
                  {item.body}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl border-2 border-[#111111] bg-white p-5">
          <p className="font-display text-sm font-bold text-[#111111]">
            Support & Issue Reporting
          </p>
          <p className="mt-1 text-sm font-medium text-[#444444]">
            Need help or want to report a bug? Visit the{' '}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#111111] underline decoration-2 underline-offset-2"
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
