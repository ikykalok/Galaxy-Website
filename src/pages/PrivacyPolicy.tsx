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
        className="nb-press inline-flex items-center gap-2 rounded-full border border-[#141518]/12 bg-white px-5 py-2.5 font-display text-xs font-semibold text-[#141518] shadow-2xs hover:border-[#141518]/25 sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.25} />
        Back to Home
      </button>

      <div className="surface-card mt-6 rounded-[28px] p-6 sm:p-8">
        <span className="inline-block rounded-full border border-[#10B981]/25 bg-[#ECFDF5] px-3.5 py-1 text-xs font-semibold text-[#065F46]">
          Effective: December 2026
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#141518] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm font-medium text-[#52555E] sm:text-base">
          Your memories belong to you. Here is our straightforward commitment to
          your privacy in Galaxy.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {sections.map((sec) => {
            const Icon = sec.icon
            return (
              <div
                key={sec.title}
                className="rounded-[22px] border border-[#141518]/8 bg-[#FAFAF8] p-5"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[#141518]/8 ${sec.pastel}`}
                >
                  <Icon className="h-5 w-5 text-[#141518]" strokeWidth={2.1} />
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-[#141518]">
                  {sec.title}
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#52555E]">
                  {sec.body}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#141518]/8 bg-[#FAFAF8] p-5">
          <p className="font-display text-sm font-bold text-[#141518]">
            Questions or Privacy Concerns?
          </p>
          <p className="mt-1 text-sm font-medium text-[#52555E]">
            You can inspect the full open-source codebase or open an issue anytime
            on{' '}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#4F46E5] underline decoration-[#4F46E5]/30 underline-offset-4 hover:decoration-[#4F46E5]"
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
