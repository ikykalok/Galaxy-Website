import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Coffee, Copy, Download } from 'lucide-react'
import { GITHUB_REPO_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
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
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pt-12 lg:pt-[88px]"
    >
      <div className="border-t-2 border-[#1b150d] pt-12 lg:pt-[88px]">
        <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-2">
          {/* Left Panel — About Developer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.2 }}
            className="retro-plate flex flex-col justify-between bg-[#f1eadc] p-6 sm:p-8"
          >
            <div>
              <span className="inline-block bg-[#d8202a] px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-white">
                BUILT BY A STUDENT
              </span>

              <h2 className="mt-5 font-display text-[32px] uppercase leading-[38px] tracking-[0.32px] text-[#1b150d] sm:text-[38px] sm:leading-[46px] sm:tracking-[0.38px]">
                HI, I&apos;M ALOK.
              </h2>

              <p className="mt-3 text-[15px] leading-[25.5px] text-[#1b150d]">
                I&apos;m a student and independent developer who built Galaxy
                for a clean, ad-free photo and video gallery on Android. It
                combines thoughtful Material 3 design, fast performance, and
                open development without corporate clutter.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="retro-btn-secondary inline-flex h-11 items-center gap-2 bg-white px-5"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GITHUB</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="retro-btn-secondary inline-flex h-11 items-center gap-2 bg-white px-5"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </motion.div>

          {/* Right Panel — Download & Support */}
          <motion.div
            id="support"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.2, delay: 0.05 }}
            className="retro-plate flex scroll-mt-24 flex-col justify-between bg-white p-6 sm:p-8"
          >
            <div>
              <span className="inline-block bg-[#d8202a] px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] text-white">
                READY TO EXPLORE?
              </span>

              <h2 className="mt-5 font-display text-[32px] uppercase leading-[38px] tracking-[0.32px] text-[#1b150d] sm:text-[38px] sm:leading-[46px] sm:tracking-[0.38px]">
                GET GALAXY ON ANDROID.
              </h2>

              <p className="mt-3 text-[15px] leading-[25.5px] text-[#1b150d]">
                Download the latest verified APK release ({latest.version})
                directly, or fuel independent open-source development.
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              {/* Button Row 1 */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={latest.downloadUrl}
                  onClick={() => notifyDownload(latest)}
                  className="retro-btn-primary inline-flex h-11 flex-1 items-center justify-center gap-2 px-5"
                >
                  <Download className="h-4 w-4" strokeWidth={2.5} />
                  <span>DOWNLOAD APP</span>
                </a>

                <a
                  href={COFFEE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="retro-btn-amber inline-flex h-11 flex-1 items-center justify-center gap-2 px-5"
                >
                  <Coffee className="h-4 w-4" strokeWidth={2.5} />
                  <span>BUY ME A COFFEE</span>
                </a>
              </div>

              {/* Button Row 2 — One-Click UPI Copy */}
              <button
                type="button"
                onClick={handleCopyUpi}
                className={`retro-btn-secondary flex h-11 w-full items-center justify-center gap-2 px-5 font-mono text-[12px] ${
                  copied ? 'bg-[#f4aa00] text-[#1b150d]' : 'bg-[#f1eadc]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                    <span>COPIED UPI ID: {UPI_ID}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={2.5} />
                    <span>SUPPORT (UPI: {UPI_ID})</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
