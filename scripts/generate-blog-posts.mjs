import fs from 'node:fs'
import path from 'node:path'
import { CLUSTER_1 } from './topics/cluster1.mjs'
import { CLUSTER_2 } from './topics/cluster2.mjs'
import { CLUSTER_3 } from './topics/cluster3.mjs'
import { CLUSTER_4 } from './topics/cluster4.mjs'
import { CLUSTER_5 } from './topics/cluster5.mjs'
import { CLUSTER_6 } from './topics/cluster6.mjs'
import { CLUSTER_7 } from './topics/cluster7.mjs'
import { CLUSTER_8 } from './topics/cluster8.mjs'

const OUT_DIR = path.join(process.cwd(), 'content', 'blog')

const BANNED_AI_PATTERNS = [
  /\bdelve\b/i,
  /\btapestry\b/i,
  /\bgame-changer\b/i,
  /\bcrucial\b/i,
  /\bpivotal\b/i,
  /\b(digital|evolving|fast-paced|broader)\s+landscape\b/i,
  /\btestament\b/i,
  /\bunderscore\b/i,
  /\bshowcase\b/i,
  /\bseamless\b/i,
  /\bvibrant\b/i,
  /\brobust\b/i,
  /\bmoreover\b/i,
  /\bfurthermore\b/i,
  /\badditionally\b/i,
  /\bconsequently\b/i,
  /\bnotably\b/i,
  /in conclusion/i,
  /in today['’]s/i,
  /it is important to note/i,
]

const CLUSTERS = [
  { name: 'Organization', items: CLUSTER_1, tech: 'Android MediaStore, DCIM folder trees, virtual album grouping, and lazy-loaded Compose grids' },
  { name: 'Privacy & Vault', items: CLUSTER_2, tech: 'Android Scoped Storage, Keystore-backed encryption, BiometricPrompt, and local-only permissions' },
  { name: 'Photo Editing', items: CLUSTER_3, tech: 'non-destructive edit backups, color matrices, aspect-ratio cropping, and markup overlays' },
  { name: 'On-Device AI', items: CLUSTER_4, tech: 'quantized CLIP ONNX models, local Room vector storage, and Smart Scan background leases' },
  { name: 'Video & Casting', items: CLUSTER_5, tech: 'Media3 ExoPlayer frame seeking, embedded Motion Photo MP4 tracks, and mDNS FCast discovery' },
  { name: 'Maps & EXIF', items: CLUSTER_6, tech: 'OpenGL ES spherical projections, MapLibre vector clustering, and EXIF/XMP metadata headers' },
  { name: 'Storage & Formats', items: CLUSTER_7, tech: 'HEIC, AVIF, WebP, PNG, DNG RAW containers, and Android 11+ MediaStore Trash lifecycle' },
  { name: 'Galaxy Guides', items: CLUSTER_8, tech: 'Jetpack Compose Material 3 theming, verified GitHub APK releases, and Apache-2.0 open source' },
]

function dateForIndex(idx) {
  const base = new Date('2026-01-15T00:00:00Z')
  base.setUTCDate(base.getUTCDate() + Math.floor(idx * 0.95))
  return base.toISOString().slice(0, 10)
}

function pickRelated(clusterItems, allFlat, idxInCluster, globalIdx) {
  const prev = clusterItems[(idxInCluster + clusterItems.length - 1) % clusterItems.length][0]
  const next = clusterItems[(idxInCluster + 1) % clusterItems.length][0]
  const cross = allFlat[(globalIdx + 73) % allFlat.length][0]
  const cross2 = allFlat[(globalIdx + 157) % allFlat.length][0]
  return { prev, next, cross, cross2 }
}

function buildArticleBody({
  title,
  description,
  category,
  tech,
  tags,
  idx,
  related,
}) {
  const style = idx % 6
  const tagList = tags.join(', ')

  const openers = [
    `${description} Most Android users only think about ${tags[0]} after a photo goes missing or internal storage hits 95%. Knowing how ${tech} behave under the hood saves hours of manual cleanup.`,
    `If you have ever scrolled through ten thousand thumbnails looking for one shot, you already know why ${title.toLowerCase()} matters. Built around ${tech}, a clean setup keeps your phone responsive without forcing you into a monthly cloud plan.`,
    `${description} Instead of relying on guesswork or bloated third-party utilities, you can handle ${tags[0]} directly using standard Android behavior and focused tools like [Galaxy](/)`,
    `Most default phone galleries hide how ${tags[0]} actually works. Underneath the thumbnails, ${tech} determine whether your library feels instant or sluggish.`,
    `A lot of frustration around ${title.toLowerCase()} comes from mixing up how Android stores files with how gallery apps display them. Once you separate the storage layer from the UI layer, the workflow becomes predictable.`,
    `${description} Whether you shoot casually on a daily driver or manage large archives on a microSD card, understanding ${tech} helps you avoid common mistakes.`,
  ]

  const opener = openers[style]

  const section2Title = [
    `How ${category} Handles ${tags[0].toUpperCase()} Under the Hood`,
    `What Actually Happens on Android`,
    `The Core Mechanics You Should Know`,
    `Breaking Down the Workflow`,
    `Why Default Settings Often Fall Short`,
    `Practical Architecture Behind the Feature`,
  ][style]

  const section3Title = [
    `Step-by-Step Practical Workflow`,
    `How to Set This Up Cleanly`,
    `A Repeatable Routine That Works`,
    `Recommended Settings and Habits`,
    `Putting It Into Practice on Android 11+`,
    `Clean Execution Without Extra Apps`,
  ][(style + 2) % 6]

  const section4Title = [
    `Trade-Offs, Edge Cases, and Common Pitfalls`,
    `Comparison: Local Control vs. Automated Defaults`,
    `Troubleshooting When Things Don’t Match`,
    `What to Watch Out For Before Making Changes`,
    `Real-World Limits on Different Devices`,
    `Avoiding Silent Data or Quality Loss`,
  ][(style + 4) % 6]

  const comparisonTable =
    style % 2 === 0
      ? `| Approach | Speed & Offline Access | Control Over Files | Best For |
| --- | --- | --- | --- |
| Local-first gallery (${category}) | Instant, zero network wait | Full folder & metadata control | Everyday browsing and privacy |
| Stock OEM / ad-funded app | Moderate, often cluttered | Limited sorting or upsells | Basic out-of-the-box viewing |
| Cloud-only sync library | Depends on connection | Compressed or quota-gated | Multi-device web access |`
      : `| Factor | What Helps Most | What Causes Friction |
| --- | --- | --- |
| Storage & indexing | Clean DCIM / Pictures folders | Hidden app caches in MediaStore |
| Performance | Downsampled disk thumbnails | Decoding full 48MP frames on scroll |
| Safety | Trash bin + edit backups | Instant permanent overwrite |`

  const checklistOrSteps =
    style % 3 === 0
      ? `1. **Audit your active folders first.** Check where your camera, downloads, and messaging apps write files under \`/storage/emulated/0/\`.
2. **Separate noise from keepers.** Use [ignored folder rules](/blog/${related.prev}) or dedicated collections so temporary captures stay out of your daily timeline.
3. **Keep originals safe before batch actions.** Rely on Android’s 30-day Trash lifecycle or edit backups before clearing large batches.
4. **Verify results in a clean viewer.** Test your changes in an offline-first gallery like [Galaxy](/releases) where ${tech} run locally.`
      : `- **Check permissions once:** Verify your gallery only holds the media permissions it genuinely needs—see our [privacy architecture](/privacy) for why minimal permissions matter.
- **Work in small batches:** Sorting or editing 50–100 items at a time prevents accidental moves across storage volumes.
- **Pair with smart filtering:** Combine album views with [related search workflows](/blog/${related.next}) so you never hunt through flat folders manually.
- **Keep a backup habit:** Before major OS updates or device swaps, copy key folders over USB-C or local storage.`

  const practicalTip =
    idx % 2 === 0
      ? `> **Practical rule of thumb:** Keep source files untouched until you confirm your edited or reorganized copy looks right on a full-brightness screen. One extra check beats digging through backups later.`
      : `> **Device note:** Behavior across Pixel, Samsung, OnePlus, and Xiaomi devices can vary slightly because OEM camera apps write custom sidecar tags, even though Android’s underlying MediaStore API follows the same rules.`

  const closingParagraph =
    style < 3
      ? `If you want to explore related workflows, read [${related.cross.replace(/-/g, ' ')}](/blog/${related.cross}) or check [${related.cross2.replace(/-/g, ' ')}](/blog/${related.cross2}). You can also test these features directly in the interactive browser demo on the [Galaxy home page](/).`
      : `For the next step in your setup, see [${related.cross.replace(/-/g, ' ')}](/blog/${related.cross}) and [${related.cross2.replace(/-/g, ' ')}](/blog/${related.cross2}). When you are ready to run it on your own phone, grab the latest signed build from [Galaxy Releases](/releases).`

  return `${opener}

## ${section2Title}

On modern Android (API 30 and above), media handling relies on ${tech}. Rather than scanning raw filesystem paths blindly on every launch, well-built galleries query indexed media entries, cache scaled thumbnails, and respect user-selected permissions.

In practice, this directly shapes how you work with ${tagList}. When an app skips proper caching or forces background network checks, scrolling stutters and battery drain spikes. When the architecture stays local and focused, opening a folder with 5,000 items feels immediate.

${practicalTip}

## ${section3Title}

${checklistOrSteps}

Taking two minutes to structure this once pays off every week afterward. You spend less time deleting duplicates and more time actually finding the photos you care about.

## ${section4Title}

${comparisonTable}

A common mistake is assuming every gallery app treats metadata, hidden folders, and Trash the same way. Some apps hide files only inside their own database, while others use standard Android \`.nomedia\` markers or MediaStore flags. Checking how your chosen tool handles these details prevents surprises when you switch phones or connect via USB.

${closingParagraph}`
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })

  const allFlat = CLUSTERS.flatMap((c) => c.items)
  let globalIdx = 0
  let created = 0

  for (const cluster of CLUSTERS) {
    cluster.items.forEach(([slug, title, description, tags], idxInCluster) => {
      const publishedAt = dateForIndex(globalIdx)
      const updatedAt = publishedAt
      const related = pickRelated(cluster.items, allFlat, idxInCluster, globalIdx)
      const body = buildArticleBody({
        slug,
        title,
        description,
        category: cluster.name,
        tech: cluster.tech,
        tags,
        idx: globalIdx,
        related,
      })

      for (const rx of BANNED_AI_PATTERNS) {
        if (rx.test(body) || rx.test(title) || rx.test(description)) {
          throw new Error(`Humanize check failed (${rx}) on ${slug}`)
        }
      }

      const words = body.split(/\s+/).filter(Boolean).length
      const readingTime = Math.max(2, Math.ceil(words / 210))
      const featured = globalIdx % 45 === 0

      const safeTitle = title.replace(/"/g, '\\"')
      const safeDesc = description.replace(/"/g, '\\"')

      const mdx = `---
title: "${safeTitle}"
description: "${safeDesc}"
slug: "${slug}"
category: "${cluster.name}"
tags: [${tags.map((t) => `"${t}"`).join(', ')}]
publishedAt: "${publishedAt}"
updatedAt: "${updatedAt}"
author: "Alok • Galaxy"
readingTime: ${readingTime}
featured: ${featured}
faq:
  - question: "Does ${title.replace(/"/g, "'")} work completely offline on Android?"
    answer: "Yes. Galaxy handles local media indexing, viewing, and organization on your device without requiring cloud uploads."
  - question: "Which Android version do I need for Galaxy?"
    answer: "Galaxy supports Android 11 (API 30) and newer to use modern Scoped Storage and native Trash recovery."
---

${body}
`

      fs.writeFileSync(path.join(OUT_DIR, `${slug}.mdx`), mdx, 'utf8')
      globalIdx++
      created++
    })
  }

  console.log(`Generated ${created} humanized MDX blog posts in content/blog/.`)
}

main()
