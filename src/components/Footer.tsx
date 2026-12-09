import type { RoutePath } from './Navbar'

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  return (
    <footer className="mx-auto mt-14 w-full max-w-6xl px-4 pb-10">
      <div className="border-t-[1.5px] border-[#111111]/20 pt-7">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy Android Gallery logo"
              width={28}
              height={28}
              loading="lazy"
              className="h-7 w-7 rounded-lg border-[1.5px] border-[#111111] object-contain"
            />
            <p className="text-sm font-bold text-[#111111]">
              © 2026 Galaxy. Open-source under Apache-2.0.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/blog')
              }}
              className="nb-press rounded-full border-[1.5px] border-[#111111] bg-[#E5D9FF] px-4 py-2 text-xs font-bold text-[#111111]"
            >
              Blog
            </a>
            <a
              href="/releases"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/releases')
              }}
              className="nb-press rounded-full border-[1.5px] border-[#111111] bg-[#D7F9E9] px-4 py-2 text-xs font-bold text-[#111111]"
            >
              Releases
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/privacy')
              }}
              className="nb-press rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-2 text-xs font-bold text-[#111111]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/terms')
              }}
              className="nb-press rounded-full border-[1.5px] border-[#111111] bg-[#FFF3B0] px-4 py-2 text-xs font-bold text-[#111111]"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
