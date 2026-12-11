import { useEffect, useState } from 'react'

export const GITHUB_APP_REPO_URL = 'https://github.com/ikykalok/Galaxy-App'
export const GITHUB_WEBSITE_REPO_URL = 'https://github.com/ikykalok/Galaxy-Website'
export const GITHUB_REPO_URL = GITHUB_APP_REPO_URL
export const GITHUB_RELEASES_URL = 'https://github.com/ikykalok/Galaxy-App/releases'

const LATEST_API =
  'https://api.github.com/repos/ikykalok/Galaxy-App/releases/latest'
const RELEASES_API =
  'https://api.github.com/repos/ikykalok/Galaxy-App/releases?per_page=10'
const CACHE_KEY = 'galaxy_app_releases_v2'
const CACHE_TTL_MS = 5 * 60 * 1000

export interface ReleaseInfo {
  status: 'live' | 'upcoming'
  hasApk: boolean
  version: string
  name: string
  downloadUrl: string
  releasesPageUrl: string
  apkName: string
  fileSizeMB: string
  publishedAt: string
  releaseNotes: string
  htmlUrl: string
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

const UPCOMING_RELEASE: ReleaseInfo = {
  status: 'upcoming',
  hasApk: false,
  version: 'Upcoming',
  name: 'First Release Coming Soon',
  downloadUrl: GITHUB_RELEASES_URL,
  releasesPageUrl: GITHUB_RELEASES_URL,
  apkName: 'Galaxy.apk',
  fileSizeMB: 'TBA',
  publishedAt: 'Coming Soon',
  releaseNotes:
    'The first official Galaxy Android APK release will appear here automatically as soon as it is published to ikykalok/Galaxy-App.',
  htmlUrl: GITHUB_RELEASES_URL,
}

function formatBytesToMB(bytes?: number): string {
  if (!bytes || bytes <= 0) return 'TBA'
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

  const version = raw.tag_name?.trim() || 'v1.0.0'
  return {
    status: 'live',
    hasApk: true,
    version,
    name: raw.name?.trim() || `Galaxy ${version}`,
    downloadUrl: apkAsset.browser_download_url,
    releasesPageUrl: GITHUB_RELEASES_URL,
    apkName: apkAsset.name,
    fileSizeMB: formatBytesToMB(apkAsset.size),
    publishedAt: formatDate(raw.published_at),
    releaseNotes:
      raw.body?.trim() ||
      'Official Galaxy Android APK release from GitHub Releases.',
    htmlUrl: raw.html_url || GITHUB_RELEASES_URL,
  }
}

export function useLatestRelease() {
  const [latest, setLatest] = useState<ReleaseInfo>(UPCOMING_RELEASE)
  const [releases, setReleases] = useState<ReleaseInfo[]>([])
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
          if (
            Date.now() - cached.ts < CACHE_TTL_MS &&
            cached.latest?.hasApk
          ) {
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

        const latestRes = await fetch(LATEST_API, {
          headers: { Accept: 'application/vnd.github+json' },
        })

        if (latestRes.ok) {
          const latestJson = (await latestRes.json()) as GitHubRelease
          if (!latestJson.draft) {
            resolvedLatest = parseRelease(latestJson)
          }
        }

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
        } else if (active) {
          setLatest(UPCOMING_RELEASE)
          setReleases([])
        }
      } catch {
        if (active) {
          setLatest(UPCOMING_RELEASE)
          setReleases([])
        }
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
