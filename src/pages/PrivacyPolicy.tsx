import { motion } from 'framer-motion'
import { ArrowLeft, Database, EyeOff, Lock, ShieldCheck } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_APP_REPO_URL } from '../hooks/useLatestRelease'

export function PrivacyPolicy({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void
}) {
  const sections = [
    {
      title: '1. 100% Local Media Storage',
      icon: Database,
      body: 'Galaxy is an offline-first Android Gallery application. Your photos, videos, albums, edits, and EXIF metadata remain strictly on your device. We never upload, mirror, or scan your personal media on external servers.',
    },
    {
      title: '2. Android Permissions Explained',
      icon: Lock,
      body: 'Galaxy requests Read Media Images/Videos to display your library, Access Media Location (optional) to show geotagged photo map previews, and Biometric/Keystore access solely to protect your Encrypted Vault locally.',
    },
    {
      title: '3. On-Device AI & Zero Tracking',
      icon: EyeOff,
      body: 'Optional AI search and categorization models (CLIP ONNX) run completely on your phone without internet access. Galaxy contains zero ads, zero telemetry SDKs, and zero behavioral analytics.',
    },
    {
      title: '4. GitHub Releases & External Links',
      icon: ShieldCheck,
      body: 'This official website queries the public GitHub Releases API for ikykalok/Galaxy-App to detect the latest verified Galaxy APK. External links such as GitHub, Instagram, and Buy Me a Coffee are governed by their respective privacy policies.',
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
            Effective: December 2026
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/16" />
        </div>

        <h1 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Your memories belong to you. Here is our straightforward commitment to
          your privacy in Galaxy.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {sections.map((sec) => {
            const Icon = sec.icon
            return (
              <div
                key={sec.title}
                className="rounded-2xl border border-[#2B3325]/14 bg-[#E5E8CE]/70 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2B3325]/40 bg-[#ECEFD9]">
                  <Icon className="h-4 w-4 text-[#2B3325]" strokeWidth={1.5} />
                </div>
                <h2 className="mt-4 font-display text-lg font-medium text-[#2B3325]">
                  {sec.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6D56]">
                  {sec.body}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-[#2B3325]/14 bg-[#E5E8CE]/60 p-6">
          <p className="font-display text-sm font-medium text-[#2B3325]">
            Questions or Privacy Concerns?
          </p>
          <p className="mt-1 text-sm text-[#5F6D56]">
            You can inspect the full open-source codebase or open an issue
            anytime on{' '}
            <a
              href={GITHUB_APP_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#2B3325] underline decoration-[#2B3325]/35 underline-offset-4"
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
