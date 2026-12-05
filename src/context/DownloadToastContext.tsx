import React, { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Download, ExternalLink, X } from 'lucide-react'
import { GITHUB_RELEASES_URL, type ReleaseInfo } from '../hooks/useLatestRelease'

interface ToastItem {
  id: number
  title: string
  subtitle: string
  kind: 'download' | 'copy'
  releasesUrl?: string
}

interface ToastContextValue {
  notifyDownload: (release: ReleaseInfo) => void
  notifyCopied: (label: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)

  const notifyDownload = useCallback((release: ReleaseInfo) => {
    const id = Date.now()
    setToast({
      id,
      title: `Downloading Galaxy ${release.version} APK`,
      subtitle: `${release.apkName} • ${release.fileSizeMB}`,
      kind: 'download',
      releasesUrl: release.htmlUrl || GITHUB_RELEASES_URL,
    })
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr))
    }, 5200)
  }, [])

  const notifyCopied = useCallback((label: string) => {
    const id = Date.now()
    setToast({
      id,
      title: 'Copied to clipboard!',
      subtitle: label,
      kind: 'copy',
    })
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr))
    }, 3200)
  }, [])

  return (
    <ToastContext.Provider value={{ notifyDownload, notifyCopied }}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl border-[2.5px] border-[#111111] bg-[#FFE566] p-4 nb-shadow-md"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#111111] bg-white">
                {toast.kind === 'download' ? (
                  <Download className="h-5 w-5 text-[#111111]" strokeWidth={2.5} />
                ) : (
                  <Check className="h-5 w-5 text-[#111111]" strokeWidth={2.5} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold text-[#111111]">
                  {toast.title}
                </p>
                <p className="mt-0.5 truncate text-xs font-medium text-[#111111]/80">
                  {toast.subtitle}
                </p>
                {toast.kind === 'download' && toast.releasesUrl && (
                  <a
                    href={toast.releasesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#111111] underline decoration-2 underline-offset-2 hover:opacity-75"
                  >
                    View on GitHub Releases
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Close notification"
                className="rounded-lg border-2 border-[#111111] bg-white p-1 text-[#111111] hover:bg-[#FAF8F3]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  )
}

export function useAppToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useAppToast must be used within ToastProvider')
  }
  return ctx
}
