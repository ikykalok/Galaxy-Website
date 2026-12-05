import type { RoutePath } from './Navbar'

export function Footer({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void
}) {
  return (
    <footer className="mx-auto mt-14 w-full max-w-6xl px-4 pb-10">
      <div className="border-t-[2px] border-[#111111]/20 pt-7">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <img
              src="/galaxy-logo.png"
              alt="Galaxy logo"
              className="h-7 w-7 rounded-lg border-2 border-[#111111] object-cover"
            />
            <p className="text-sm font-bold text-[#111111]">
              © 2026 Galaxy. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="nb-press rounded-full border-2 border-[#111111] bg-white px-4 py-2 text-xs font-bold text-[#111111] nb-shadow-sm"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="nb-press rounded-full border-2 border-[#111111] bg-[#FFF3B0] px-4 py-2 text-xs font-bold text-[#111111] nb-shadow-sm"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
