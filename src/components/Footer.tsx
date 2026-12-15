import type { RoutePath } from './Navbar'

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  return (
    <footer className="mx-auto mt-16 w-full max-w-6xl px-4 pb-10 lg:mt-[88px]">
      <div className="border-t-2 border-[#1b150d] pt-7">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery logo"
              width={30}
              height={30}
              loading="lazy"
              className="h-7 w-7 border-2 border-[#1b150d] bg-white object-contain"
            />
            <p className="font-mono text-[12px] text-[#1b150d]">
              © 2026 GALAXY. OPEN-SOURCE UNDER APACHE-2.0.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/blog')
              }}
              className="border border-[#1b150d] bg-white px-3.5 py-1.5 text-[13px] font-bold text-[#1b150d] transition-colors hover:bg-[#d8202a] hover:text-white"
            >
              Blog
            </a>
            <a
              href="/releases"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/releases')
              }}
              className="border border-[#1b150d] bg-white px-3.5 py-1.5 text-[13px] font-bold text-[#1b150d] transition-colors hover:bg-[#d8202a] hover:text-white"
            >
              Releases
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/privacy')
              }}
              className="border border-[#1b150d] bg-white px-3.5 py-1.5 text-[13px] font-bold text-[#1b150d] transition-colors hover:bg-[#d8202a] hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/terms')
              }}
              className="border border-[#1b150d] bg-white px-3.5 py-1.5 text-[13px] font-bold text-[#1b150d] transition-colors hover:bg-[#d8202a] hover:text-white"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
