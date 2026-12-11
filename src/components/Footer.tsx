import type { RoutePath } from './Navbar'

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  return (
    <footer className="mx-auto mt-20 w-full max-w-7xl px-5 pb-12 sm:px-8 lg:px-12">
      <div className="border-t border-[#2B3325]/16 pt-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery logo"
              width={28}
              height={28}
              loading="lazy"
              className="h-7 w-7 rounded-lg border border-[#2B3325]/20 object-contain"
            />
            <p className="text-sm text-[#5F6D56]">
              © 2026 Galaxy. Open-source under Apache-2.0.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/blog')
              }}
              className="sage-press rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-4 py-1.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325]"
            >
              Blog
            </a>
            <a
              href="/releases"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/releases')
              }}
              className="sage-press rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-4 py-1.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325]"
            >
              Releases
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/privacy')
              }}
              className="sage-press rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-4 py-1.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/terms')
              }}
              className="sage-press rounded-full border border-[#2B3325]/25 bg-[#ECEFD9] px-4 py-1.5 text-xs font-normal text-[#2B3325] hover:border-[#2B3325]"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
