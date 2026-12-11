import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Coffee, Copy } from 'lucide-react'
import {
  GITHUB_APP_REPO_URL,
  GITHUB_WEBSITE_REPO_URL,
  type ReleaseInfo,
} from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import { GitHubIcon, InstagramIcon } from './BrandIcons'

const UPI_ID = '7014180967@fam'
const INSTAGRAM_URL =
  'https://www.instagram.com/ikyk.alok?fqnt=aW5xdm51YTF4Yjh3'
const COFFEE_URL = 'https://buymeacoffee.com/ikyk'

export function AboutSupportSection({ latest }: { latest: ReleaseInfo }) {
  const { notifyDownload, notifyCopied } = useAppToast()
  const [copied, setCopied] = useState(false)

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
    } catch {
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
      className="mx-auto mt-24 w-full max-w-7xl scroll-mt-24 px-5 sm:mt-28 sm:px-8 lg:px-12"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Card — About Developer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-7 sm:p-9"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
                Built by a Student
              </span>
              <span className="h-px flex-1 bg-[#2B3325]/16" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-4xl">
              Hi, I&apos;m Alok.
            </h2>

            <p className="mt-4 text-sm leading-[1.7] text-[#5F6D56] sm:text-base">
              I&apos;m a student and independent developer who built Galaxy for
              a clean, ad-free photo and video gallery on Android. It combines
              thoughtful Material 3 design, fast performance, and open
              development without corporate clutter.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_APP_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="sage-press inline-flex items-center gap-2 rounded-full border border-[#2B3325]/35 px-5 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325] hover:bg-[#E5E8CE] sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Galaxy App</span>
            </a>

            <a
              href={GITHUB_WEBSITE_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="sage-press inline-flex items-center gap-2 rounded-full border border-[#2B3325]/35 px-5 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325] hover:bg-[#E5E8CE] sm:text-sm"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Website Repo</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="sage-press inline-flex items-center gap-2 rounded-full border border-[#2B3325]/35 px-5 py-2.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325] hover:bg-[#E5E8CE] sm:text-sm"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Instagram</span>
            </a>
          </div>
        </motion.div>

        {/* Right Card — Download & Support */}
        <motion.div
          id="support"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          className="flex scroll-mt-24 flex-col justify-between rounded-3xl border border-[#2B3325]/16 bg-[#ECEFD9] p-7 sm:p-9"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
                Ready to Explore?
              </span>
              <span className="h-px flex-1 bg-[#2B3325]/16" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-4xl">
              Get Galaxy on Android.
            </h2>

            <p className="mt-4 text-sm leading-[1.7] text-[#5F6D56] sm:text-base">
              {latest.hasApk
                ? `Download the latest verified APK release (${latest.version}) directly, or fuel independent open-source development.`
                : 'Releases from ikykalok/Galaxy-App appear here automatically, or you can fuel independent open-source development.'}
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {/* Button Row 1 */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={latest.downloadUrl}
                target={latest.hasApk ? undefined : '_blank'}
                rel={latest.hasApk ? undefined : 'noreferrer'}
                onClick={() => notifyDownload(latest)}
                className="sage-press group inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#3F5036] px-5 py-3 text-xs font-medium text-[#F1F3E2] hover:bg-[#314029] sm:text-sm"
              >
                <span>{latest.hasApk ? 'Download App' : 'APK Coming Soon'}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </a>

              <a
                href={COFFEE_URL}
                target="_blank"
                rel="noreferrer"
                className="sage-press inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#789575] px-5 py-3 text-xs font-medium text-[#F1F3E2] hover:bg-[#668263] sm:text-sm"
              >
                <Coffee className="h-4 w-4" strokeWidth={1.6} />
                <span>Buy Me a Coffee</span>
              </a>
            </div>

            {/* Button Row 2 — One-Click UPI Copy */}
            <button
              type="button"
              onClick={handleCopyUpi}
              className={`sage-press flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-xs font-normal transition-colors sm:text-sm ${
                copied
                  ? 'border-[#3F5036] bg-[#DCE0C3] text-[#2B3325]'
                  : 'border-[#2B3325]/35 bg-transparent text-[#2B3325] hover:border-[#2B3325] hover:bg-[#E5E8CE]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#3F5036]" strokeWidth={1.8} />
                  <span>Copied UPI ID ({UPI_ID})</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  <span>Support ({UPI_ID})</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
