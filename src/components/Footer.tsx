import type { RoutePath } from './Navbar'

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  return (
    <footer className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-3 pb-8 sm:px-4">
      <div className="os-window px-4 py-5 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery logo"
              width={28}
              height={28}
              loading="lazy"
              className="pixelated h-7 w-7 border-2 border-[#1E1410] bg-white object-contain"
            />
            <p className="font-mono text-[11px] font-bold text-[#1E1410]">
              © 2026 GALAXY OS • OPEN-SOURCE UNDER APACHE-2.0
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/blog')
              }}
              className="os-btn px-3 py-1.5 text-[11px]"
            >
              BLOG
            </a>
            <a
              href="/releases"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/releases')
              }}
              className="os-btn px-3 py-1.5 text-[11px]"
            >
              RELEASES
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/privacy')
              }}
              className="os-btn px-3 py-1.5 text-[11px]"
            >
              PRIVACY
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/terms')
              }}
              className="os-btn px-3 py-1.5 text-[11px]"
            >
              TERMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
