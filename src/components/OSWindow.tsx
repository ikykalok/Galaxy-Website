import React from 'react'

interface OSWindowProps {
  id?: string
  title: string
  badge?: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
  onClose?: () => void
}

export function OSWindow({
  id,
  title,
  badge,
  icon,
  children,
  className = '',
  bodyClassName = 'p-5 sm:p-8',
  onClose,
}: OSWindowProps) {
  return (
    <section
      id={id}
      className={`os-window overflow-hidden ${className}`}
    >
      {/* Classic OS Title Bar */}
      <div className="os-titlebar flex items-center justify-between px-3.5 py-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {icon && <span className="shrink-0">{icon}</span>}
          <span className="truncate font-pixel text-[11px] uppercase tracking-[0.06em] text-[#1E1410] sm:text-[12px]">
            {title}
          </span>
          {badge && (
            <span className="hidden border border-[#1E1410] bg-[#6E1D2B] px-1.5 py-0.5 font-pixel text-[9px] uppercase text-[#FFFBF2] sm:inline-block">
              {badge}
            </span>
          )}
        </div>

        {/* Classic Window Controls */}
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="flex h-4 w-4 items-center justify-center border border-[#1E1410] bg-[#FFFBF2] font-mono text-[10px] font-bold leading-none text-[#1E1410]">
            _
          </span>
          <span className="flex h-4 w-4 items-center justify-center border border-[#1E1410] bg-[#FFFBF2] font-mono text-[10px] font-bold leading-none text-[#1E1410]">
            □
          </span>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close window"
              className="flex h-4 w-4 items-center justify-center border border-[#1E1410] bg-[#6E1D2B] font-mono text-[10px] font-bold leading-none text-[#FFFBF2] hover:bg-[#D8202A]"
            >
              ×
            </button>
          ) : (
            <span className="flex h-4 w-4 items-center justify-center border border-[#1E1410] bg-[#FFFBF2] font-mono text-[10px] font-bold leading-none text-[#1E1410]">
              ×
            </span>
          )}
        </div>
      </div>

      {/* Window Content */}
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
