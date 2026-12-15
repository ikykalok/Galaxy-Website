import { motion } from 'framer-motion'
import { ArrowLeft, Database, EyeOff, Lock, ShieldCheck } from 'lucide-react'
import type { RoutePath } from '../components/Navbar'
import { GITHUB_REPO_URL } from '../hooks/useLatestRelease'
import { OSWindow } from '../components/OSWindow'
import { PixelShieldIcon } from '../components/PixelIcons'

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
          title="PRIVACY_POLICY.TXT — 100% OFFLINE"
          badge="ZERO TRACKING"
          icon={<PixelShieldIcon className="h-4 w-4" />}
        >
          <span className="inline-block border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.04em] text-[#FFFBF2]">
            EFFECTIVE: DECEMBER 2026
          </span>
          <h1 className="mt-4 font-pixel text-[24px] uppercase leading-[1.28] text-[#1E1410] sm:text-[34px]">
            PRIVACY POLICY
          </h1>
          <p className="mt-2 font-mono-os text-[13px] leading-[22px] text-[#6B5649] sm:text-[14px]">
            Your memories belong to you. Here is our straightforward commitment to
            your privacy in Galaxy.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {sections.map((sec) => {
              const Icon = sec.icon
              return (
                <div
                  key={sec.title}
                  className="retro-card p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center border-2 border-[#1E1410] bg-[#FAF3E6]">
                    <Icon className="h-5 w-5 text-[#1E1410]" strokeWidth={2.2} />
                  </div>
                  <h2 className="mt-4 font-pixel text-[15px] uppercase text-[#1E1410]">
                    {sec.title}
                  </h2>
                  <p className="mt-2 font-mono-os text-[13px] leading-[21px] text-[#1E1410]">
                    {sec.body}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-6 border-2 border-[#1E1410] bg-[#FFFBF2] p-5">
            <p className="font-pixel text-[14px] uppercase text-[#1E1410]">
              QUESTIONS OR PRIVACY CONCERNS?
            </p>
            <p className="mt-1.5 font-mono-os text-[13px] leading-[21px] text-[#1E1410]">
              You can inspect the full open-source codebase or open an issue anytime
              on{' '}
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#6E1D2B] underline decoration-2 underline-offset-2"
              >
                GitHub
              </a>
              .
            </p>
          </div>
        </OSWindow>
      </div>
    </motion.main>
  )
}
