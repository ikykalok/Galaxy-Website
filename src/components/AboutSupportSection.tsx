import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Coffee,
  Copy,
  Download,
  Heart,
  Sparkles,
} from 'lucide-react'
import { GITHUB_REPO_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import { GitHubIcon, InstagramIcon } from './BrandIcons'

const UPI_ID = '7014180967@fam'
const INSTAGRAM_URL = 'https://www.instagram.com/ikyk.alok?fqnt=aW5xdm51YTF4Yjh3'
const COFFEE_URL = 'https://buymeacoffee.com/ikyk'

export function AboutSupportSection({ latest }: { latest: ReleaseInfo }) {
  const { notifyDownload, notifyCopied } = useAppToast()
  const [copied, setCopied] = useState(false)

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
    } catch {
      // Fallback for restricted clipboard environments
      const el = document.createElement('textarea')
      el.value = UPI_ID
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    notifyCopied(`UPI ID: ${UPI_ID}`)
    setTimeout(() => setCopied(false), 2400)
  }

  return (
    <section
      id="about"
      className="mx-auto mt-20 w-full max-w-6xl scroll-mt-28 px-4 sm:mt-24"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Card — About Developer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          className="surface-card flex flex-col justify-between rounded-[26px] p-6 sm:p-8"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4F46E5]/20 bg-[#EEF2FF] px-3.5 py-1 text-[11px] font-semibold text-[#4F46E5]">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.25} />
              Built by a Student
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#141518] sm:text-4xl">
              Hi, I&apos;m Alok.
            </h2>

            <p className="mt-3 text-sm font-medium leading-relaxed text-[#52555E] sm:text-base">
              I&apos;m a student and independent developer who built Galaxy for a
              clean, ad-free photo and video gallery on Android. It combines
              thoughtful Material 3 design, fast performance, and open
              development without corporate clutter.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="nb-press inline-flex items-center gap-2 rounded-full border border-[#141518]/12 bg-white px-5 py-2.5 font-display text-xs font-semibold text-[#141518] shadow-2xs hover:border-[#141518]/25 sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="nb-press inline-flex items-center gap-2 rounded-full border border-[#F43F5E]/20 bg-[#FFF1F2] px-5 py-2.5 font-display text-xs font-semibold text-[#BE123C] hover:bg-[#FFE4E6] sm:text-sm"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </motion.div>

        {/* Right Card — Download & Support */}
        <motion.div
          id="support"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24, delay: 0.06 }}
          className="surface-card flex scroll-mt-28 flex-col justify-between rounded-[26px] p-6 sm:p-8"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F43F5E]/20 bg-[#FFF1F2] px-3.5 py-1 text-[11px] font-semibold text-[#BE123C]">
              <Heart className="h-3.5 w-3.5" strokeWidth={2.25} />
              Ready to Explore?
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#141518] sm:text-4xl">
              Get Galaxy on Android.
            </h2>

            <p className="mt-3 text-sm font-medium leading-relaxed text-[#52555E] sm:text-base">
              Download the latest verified APK release ({latest.version})
              directly, or fuel independent open-source development.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            {/* Button Row 1 */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={latest.downloadUrl}
                onClick={() => notifyDownload(latest)}
                className="nb-press inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141518] px-5 py-3 font-display text-xs font-semibold text-white shadow-sm hover:bg-[#4F46E5] sm:text-sm"
              >
                <Download className="h-4 w-4" strokeWidth={2.25} />
                Download App
              </a>

              <a
                href={COFFEE_URL}
                target="_blank"
                rel="noreferrer"
                className="nb-press inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F59E0B]/30 bg-[#FEF3C7] px-5 py-3 font-display text-xs font-semibold text-[#92400E] hover:bg-[#FDE68A] sm:text-sm"
              >
                <Coffee className="h-4 w-4" strokeWidth={2.25} />
                Buy Me a Coffee
              </a>
            </div>

            {/* Button Row 2 — One-Click UPI Copy */}
            <button
              type="button"
              onClick={handleCopyUpi}
              className={`nb-press flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 font-display text-xs font-semibold transition-colors sm:text-sm ${
                copied
                  ? 'border-[#10B981]/30 bg-[#ECFDF5] text-[#065F46]'
                  : 'border-[#141518]/10 bg-[#F3F2EE] text-[#141518] hover:bg-[#EAE8E1]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.75} />
                  Copied UPI ID! ({UPI_ID})
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={2.4} />
                  Support ({UPI_ID})
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
