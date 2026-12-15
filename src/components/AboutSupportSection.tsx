import { useState } from 'react'
import { Check, Coffee, Copy, Download } from 'lucide-react'
import { GITHUB_REPO_URL, type ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'
import { GitHubIcon, InstagramIcon } from './BrandIcons'
import { OSWindow } from './OSWindow'
import { PixelHeartIcon } from './PixelIcons'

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
    <div id="about" className="scroll-mt-20">
      <OSWindow
        title="ABOUT_AND_SUPPORT.EXE"
        badge="CREATOR"
        icon={<PixelHeartIcon className="h-4 w-4" />}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Panel — About Developer */}
          <div className="flex flex-col justify-between border-2 border-[#1E1410] bg-[#FFFBF2] p-5 sm:p-7">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/images/avatar-pixel.png"
                  alt="Alok Pixel Portrait"
                  width={44}
                  height={44}
                  className="pixelated h-11 w-11 border-2 border-[#1E1410] bg-[#F4A582] object-cover"
                />
                <span className="border border-[#1E1410] bg-[#6E1D2B] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.05em] text-[#FFFBF2]">
                  BUILT BY A STUDENT
                </span>
              </div>

              <h2 className="mt-4 font-pixel text-[24px] uppercase leading-[30px] text-[#1E1410] sm:text-[28px]">
                HI, I&apos;M ALOK.
              </h2>

              <p className="mt-3 font-mono-os text-[13px] leading-[22px] text-[#1E1410] sm:text-[14px]">
                I&apos;m a student and independent developer who built Galaxy
                for a clean, ad-free photo and video gallery on Android. It
                combines thoughtful Material 3 design, fast performance, and
                open development without corporate clutter.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="os-btn inline-flex items-center gap-2 px-4 py-2.5"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GITHUB</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="os-btn inline-flex items-center gap-2 px-4 py-2.5"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>

          {/* Right Panel — Download & Support */}
          <div
            id="support"
            className="flex scroll-mt-24 flex-col justify-between border-2 border-[#1E1410] bg-[#F5ECDC] p-5 sm:p-7"
          >
            <div>
              <span className="inline-block border border-[#1E1410] bg-[#F4C44E] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-[0.05em] text-[#1E1410]">
                READY TO EXPLORE?
              </span>

              <h2 className="mt-4 font-pixel text-[24px] uppercase leading-[30px] text-[#1E1410] sm:text-[28px]">
                GET GALAXY ON ANDROID.
              </h2>

              <p className="mt-3 font-mono-os text-[13px] leading-[22px] text-[#1E1410] sm:text-[14px]">
                Download the latest verified APK release ({latest.version})
                directly, or fuel independent open-source development.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {/* Button Row 1 */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={latest.downloadUrl}
                  onClick={() => notifyDownload(latest)}
                  className="os-btn-crimson inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5"
                >
                  <Download className="h-4 w-4" strokeWidth={2.5} />
                  <span>DOWNLOAD APP</span>
                </a>

                <a
                  href={COFFEE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="os-btn-gold inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5"
                >
                  <Coffee className="h-4 w-4" strokeWidth={2.5} />
                  <span>BUY ME A COFFEE</span>
                </a>
              </div>

              {/* Button Row 2 — One-Click UPI Copy */}
              <button
                type="button"
                onClick={handleCopyUpi}
                className={`os-btn flex w-full items-center justify-center gap-2 px-4 py-2.5 font-mono text-[12px] ${
                  copied ? 'bg-[#DCFCE7]' : 'bg-[#FFFBF2]'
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
          </div>
        </div>
      </OSWindow>
    </div>
  )
}
