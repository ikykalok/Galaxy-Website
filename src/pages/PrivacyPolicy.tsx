import { motion } from 'framer-motion'
import { ArrowLeft, Database, EyeOff, Lock, ShieldCheck } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'

export function PrivacyPolicy({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void
}) {
  const sections = [
    {
      title: '1. 100% Local Media Storage',
      icon: Database,
      pastel: 'bg-[#FFF3B0]',
      body: 'Galaxy is an offline-first Android Gallery application. Your photos, videos, albums, edits, and EXIF metadata remain strictly on your device. We never upload, mirror, or scan your personal media on external servers.',
    },
    {
      title: '2. Android Permissions Explained',
      icon: Lock,
      pastel: 'bg-[#E5D9FF]',
      body: 'Galaxy requests Read Media Images/Videos to display your library, Access Media Location (optional) to show geotagged photo map previews, and Biometric/Keystore access solely to protect your Encrypted Vault locally.',
    },
    {
      title: '3. On-Device AI & Zero Tracking',
      icon: EyeOff,
      pastel: 'bg-[#D7F9E9]',
      body: 'Optional AI search and categorization models (CLIP ONNX) run completely on your phone without internet access. Galaxy contains zero ads, zero telemetry SDKs, and zero behavioral analytics.',
    },
    {
      title: '4. GitHub Releases & External Links',
      icon: ShieldCheck,
      pastel: 'bg-[#FFD6E4]',
      body: 'This official website queries the public GitHub Releases API to detect the latest verified Galaxy APK. External links such as GitHub, Instagram, and Buy Me a Coffee are governed by their respective privacy policies.',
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
        <span className="inline-block rounded-full border-2 border-[#111111] bg-[#D7F9E9] px-3.5 py-1 text-xs font-bold text-[#111111]">
          EFFECTIVE: DECEMBER 2026
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm font-medium text-[#444444] sm:text-base">
          Your memories belong to you. Here is our straightforward commitment to
          your privacy in Galaxy.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {sections.map((sec) => {
            const Icon = sec.icon
            return (
              <div
                key={sec.title}
                className={`rounded-[22px] border-[2.5px] border-[#111111] p-5 nb-shadow ${sec.pastel}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-white">
                  <Icon className="h-5 w-5 text-[#111111]" strokeWidth={2.4} />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#111111]">
                  {sec.title}
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#222222]/90">
                  {sec.body}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl border-2 border-[#111111] bg-white p-5">
          <p className="font-display text-sm font-bold text-[#111111]">
            Questions or Privacy Concerns?
          </p>
          <p className="mt-1 text-sm font-medium text-[#444444]">
            You can inspect the full open-source codebase or open an issue anytime
            on{' '}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#111111] underline decoration-2 underline-offset-2"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </motion.main>
  )
}
