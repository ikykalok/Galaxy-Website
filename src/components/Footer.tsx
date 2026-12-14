import type { RoutePath } from './Navbar'

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  return (
    <footer className="mx-auto mt-16 w-full max-w-6xl px-4 pb-10">
      <div className="border-t border-white/60 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery logo"
              width={28}
              height={28}
              loading="lazy"
              className="h-7 w-7 rounded-lg border border-white/70 object-contain shadow-2xs"
            />
            <p className="text-sm font-semibold text-[#334155]">
              © 2026 Galaxy. Open-source under Apache-2.0.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/blog')
              }}
              className="nb-press lg-glass rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-white hover:text-[#3B82F6]"
            >
              Blog
            </a>
            <a
              href="/releases"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/releases')
              }}
              className="nb-press lg-glass rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-white hover:text-[#3B82F6]"
            >
              Releases
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/privacy')
              }}
              className="nb-press lg-glass rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-white"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/terms')
              }}
              className="nb-press lg-glass rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-white"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
