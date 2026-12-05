import { useEffect, useState } from 'react'

export const GITHUB_REPO_URL =
  'https://github.com/ikykalok/Galaxy-Website-And-APK'
export const GITHUB_RELEASES_URL =
  'https://github.com/ikykalok/Galaxy-Website-And-APK/releases'
export const FALLBACK_APK_URL =
  'https://github.com/ikykalok/Galaxy-Website-And-APK/releases/download/v.1.0.1/Galaxy.v.1.0.1.apk'

const LATEST_API =
  'https://api.github.com/repos/ikykalok/Galaxy-Website-And-APK/releases/latest'
const RELEASES_API =
  'https://api.github.com/repos/ikykalok/Galaxy-Website-And-APK/releases'
const CACHE_KEY = 'galaxy_github_releases_v1'
const CACHE_TTL_MS = 5 * 60 * 1000

export interface ReleaseInfo {
  version: string
  name: string
  downloadUrl: string
  apkName: string
  fileSizeMB: string
  publishedAt: string
  releaseNotes: string
  htmlUrl: string
  isFallback: boolean
}

interface GitHubAsset {
  name: string
  browser_download_url: string
  size: number
}

interface GitHubRelease {
  tag_name: string
  name: string | null
  published_at: string
  body: string | null
  html_url: string
  draft?: boolean
  prerelease?: boolean
  assets?: GitHubAsset[]
}

const DEFAULT_RELEASE: ReleaseInfo = {
  version: 'v.1.0.1',
  name: 'Galaxy v.1.0.1',
  downloadUrl: FALLBACK_APK_URL,
  apkName: 'Galaxy.v.1.0.1.apk',
  fileSizeMB: '689 MB',
  publishedAt: 'Dec 2026',
  releaseNotes:
    'Latest verified Galaxy Android APK release with Jetpack Compose timeline, on-device AI search, photo editor, encrypted vault, and 360° panorama viewer.',
  htmlUrl: GITHUB_RELEASES_URL,
  isFallback: true,
}

function formatBytesToMB(bytes?: number): string {
  if (!bytes || bytes <= 0) return '689 MB'
  const mb = bytes / (1024 * 1024)
  return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1)} MB`
}

function formatDate(iso?: string): string {
  if (!iso) return 'Recent'
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return 'Recent'
  }
}

function parseRelease(raw: GitHubRelease): ReleaseInfo | null {
  const apkAsset = raw.assets?.find((a) =>
    a.name.toLowerCase().endsWith('.apk')
  )
  if (!apkAsset) return null

  return {
    version: raw.tag_name || 'v.1.0.1',
    name: raw.name || `Galaxy ${raw.tag_name}`,
    downloadUrl: apkAsset.browser_download_url || FALLBACK_APK_URL,
    apkName: apkAsset.name,
    fileSizeMB: formatBytesToMB(apkAsset.size),
    publishedAt: formatDate(raw.published_at),
    releaseNotes:
      raw.body?.trim() ||
      'Official Galaxy Android APK release from GitHub Releases.',
    htmlUrl: raw.html_url || GITHUB_RELEASES_URL,
    isFallback: false,
  }
}

export function useLatestRelease() {
  const [latest, setLatest] = useState<ReleaseInfo>(DEFAULT_RELEASE)
  const [releases, setReleases] = useState<ReleaseInfo[]>([DEFAULT_RELEASE])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    let active = true

    async function fetchReleases() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY)
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as {
            ts: number
            latest: ReleaseInfo
            releases: ReleaseInfo[]
          }
          if (Date.now() - cached.ts < CACHE_TTL_MS && cached.latest) {
            if (active) {
              setLatest(cached.latest)
              setReleases(
                cached.releases?.length ? cached.releases : [cached.latest]
              )
              setLoading(false)
            }
            return
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      try {
        let resolvedLatest: ReleaseInfo | null = null
        const resolvedList: ReleaseInfo[] = []

        const listRes = await fetch(RELEASES_API, {
          headers: { Accept: 'application/vnd.github+json' },
        })

        if (listRes.ok) {
          const listJson = (await listRes.json()) as GitHubRelease[]
          for (const rel of listJson) {
            if (rel.draft) continue
            const parsed = parseRelease(rel)
            if (parsed) resolvedList.push(parsed)
          }
        }

        const latestRes = await fetch(LATEST_API, {
          headers: { Accept: 'application/vnd.github+json' },
        })

        if (latestRes.ok) {
          const latestJson = (await latestRes.json()) as GitHubRelease
          resolvedLatest = parseRelease(latestJson)
        }

        if (!resolvedLatest && resolvedList.length > 0) {
          resolvedLatest = resolvedList[0]
        }

        if (resolvedLatest && active) {
          const finalList =
            resolvedList.length > 0 ? resolvedList : [resolvedLatest]
          setLatest(resolvedLatest)
          setReleases(finalList)

          try {
            sessionStorage.setItem(
              CACHE_KEY,
              JSON.stringify({
                ts: Date.now(),
                latest: resolvedLatest,
                releases: finalList,
              })
            )
          } catch {
            // Ignore storage quota errors
          }
        }
      } catch {
        // Silent fallback to DEFAULT_RELEASE
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchReleases()
    return () => {
      active = false
    }
  }, [])

  return { latest, releases, loading }
}
