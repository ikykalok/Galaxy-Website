import React, { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Download, ExternalLink, X } from 'lucide-react'
import { GITHUB_RELEASES_URL, type ReleaseInfo } from '../hooks/useLatestRelease'

interface ToastItem {
  id: number
  title: string
  subtitle: string
  kind: 'download' | 'upcoming' | 'copy'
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
    if (release.hasApk) {
      setToast({
        id,
        title: `Downloading Galaxy ${release.version} APK`,
        subtitle: `${release.apkName} • ${release.fileSizeMB}`,
        kind: 'download',
        releasesUrl: release.htmlUrl || GITHUB_RELEASES_URL,
      })
    } else {
      setToast({
        id,
        title: 'First APK Release Coming Soon',
        subtitle: 'Follow ikykalok/Galaxy-App on GitHub for the initial build.',
        kind: 'upcoming',
        releasesUrl: release.releasesPageUrl || GITHUB_RELEASES_URL,
      })
    }
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr))
    }, 5200)
  }, [])

  const notifyCopied = useCallback((label: string) => {
    const id = Date.now()
    setToast({
      id,
      title: 'Copied to clipboard',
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
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl border border-[#2B3325]/25 bg-[#ECEFD9]/95 p-4 shadow-[0_14px_34px_rgba(43,51,37,0.14)] backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2B3325]/40 bg-[#E5E8CE]">
                {toast.kind === 'download' ? (
                  <Download className="h-4 w-4 text-[#2B3325]" strokeWidth={1.75} />
                ) : toast.kind === 'upcoming' ? (
                  <Clock className="h-4 w-4 text-[#2B3325]" strokeWidth={1.75} />
                ) : (
                  <Check className="h-4 w-4 text-[#2B3325]" strokeWidth={1.75} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#2B3325]">
                  {toast.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#5F6D56]">
                  {toast.subtitle}
                </p>
                {(toast.kind === 'download' || toast.kind === 'upcoming') &&
                  toast.releasesUrl && (
                    <a
                      href={toast.releasesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#3F5036] underline decoration-[#3F5036]/40 underline-offset-4 hover:text-[#2B3325]"
                    >
                      View on GitHub Releases
                      <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                    </a>
                  )}
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Close notification"
                className="rounded-full border border-[#2B3325]/20 p-1.5 text-[#5F6D56] transition-colors hover:border-[#2B3325]/50 hover:text-[#2B3325]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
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
