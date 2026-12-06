import fs from 'node:fs'
import path from 'node:path'

interface RoadmapTopic {
  slug: string
  title: string
  primaryKeyword: string
  secondaryKeywords: string[]
  category: string
  searchIntent: 'informational' | 'comparison' | 'troubleshooting' | 'tutorial' | 'listicle'
  cluster: string
  status: 'published' | 'planned'
  internalLinks: string[]
}

const CLUSTERS: Array<{
  cluster: string
  category: string
  topics: Array<[string, string, string, RoadmapTopic['searchIntent']]>
}> = [
  {
    cluster: 'android-gallery-apps',
    category: 'Android Gallery Apps',
    topics: [
      ['best-offline-gallery-apps-android', 'Best Offline Gallery Apps for Android Without Ads', 'best offline gallery apps for android', 'comparison'],
      ['ad-free-android-gallery-apps-2026', 'Top Ad-Free Android Gallery Apps Worth Using', 'ad free android gallery apps', 'listicle'],
      ['lightweight-gallery-alternatives-google-photos', 'Lightweight Gallery Alternatives to Google Photos', 'lightweight gallery alternative to google photos', 'comparison'],
      ['fast-gallery-apps-low-ram-android', 'Fast Gallery Apps for Low-RAM Android Phones', 'fast gallery app for low ram android', 'listicle'],
      ['open-source-android-gallery-apps', 'Best Open-Source Android Gallery Apps', 'open source android gallery app', 'listicle'],
      ['material-3-gallery-apps-android', 'Best Material 3 Gallery Apps for Android', 'material 3 gallery app android', 'listicle'],
      ['galaxy-vs-google-photos-offline', 'Galaxy vs Google Photos: Offline Speed and Privacy', 'galaxy vs google photos', 'comparison'],
      ['gallery-apps-with-built-in-vault', 'Android Gallery Apps With a Built-In Private Vault', 'android gallery app with vault', 'listicle'],
      ['gallery-apps-for-large-libraries', 'Best Android Galleries for 20,000+ Photos', 'android gallery for large photo library', 'comparison'],
      ['gallery-apps-without-cloud-sync', 'Android Gallery Apps Without Forced Cloud Sync', 'android gallery without cloud sync', 'listicle'],
      ['best-android-gallery-for-raw-photos', 'Best Android Gallery Apps for Viewing RAW Photos', 'android gallery app for raw photos', 'comparison'],
      ['gallery-apps-with-exif-viewer', 'Android Gallery Apps With Full EXIF Metadata Viewers', 'android gallery with exif viewer', 'listicle'],
      ['minimalist-photo-gallery-android', 'Minimalist Photo Gallery Apps for Android', 'minimalist photo gallery android', 'listicle'],
      ['best-android-gallery-for-sd-cards', 'Best Android Gallery Apps for SD Card Libraries', 'android gallery app for sd card', 'comparison'],
      ['gallery-apps-with-video-player', 'Android Gallery Apps With Smooth Built-In Video Players', 'android gallery with video player', 'listicle'],
      ['how-to-choose-android-gallery-app', 'How to Choose the Right Android Gallery App', 'how to choose android gallery app', 'informational'],
      ['why-stock-gallery-apps-show-ads', 'Why Many Stock Android Gallery Apps Show Ads', 'why stock android gallery has ads', 'informational'],
      ['switching-from-cloud-to-local-gallery', 'Switching From a Cloud Gallery to a Local Android App', 'switch from cloud to local gallery android', 'tutorial'],
      ['best-tablet-gallery-apps-android', 'Best Photo Gallery Apps for Android Tablets', 'best photo gallery app for android tablet', 'listicle'],
      ['gallery-apps-with-recycle-bin', 'Android Gallery Apps With a Reliable Recycle Bin', 'android gallery with recycle bin', 'listicle'],
      ['gallery-apps-supporting-360-panoramas', 'Android Gallery Apps That Support 360° Panoramas', 'android gallery 360 panorama', 'listicle'],
      ['best-gallery-for-motion-photos-android', 'Best Android Galleries for Motion and Live Photos', 'android gallery for motion photos', 'comparison'],
      ['offline-ai-search-gallery-apps', 'Offline AI Search in Android Gallery Apps Explained', 'offline ai search android gallery', 'informational'],
      ['best-gallery-for-custom-albums', 'Best Android Gallery Apps for Custom Album Sorting', 'android gallery custom album sorting', 'listicle'],
      ['gallery-apps-with-map-view', 'Android Gallery Apps With Interactive Location Maps', 'android gallery map view', 'listicle'],
      ['privacy-first-gallery-apps-android', 'Privacy-First Photo Gallery Apps for Android', 'privacy first android gallery app', 'listicle'],
      ['best-gallery-for-screenshots-android', 'Best Android Gallery Apps for Managing Screenshots', 'android gallery for screenshots', 'listicle'],
      ['gallery-apps-with-photo-editor', 'Android Gallery Apps With a Built-In Photo Editor', 'android gallery with photo editor', 'listicle'],
      ['gallery-apps-that-hide-folders', 'Android Gallery Apps That Hide Noisy App Folders', 'android gallery hide folders', 'listicle'],
      ['best-gallery-for-amoled-dark-mode', 'Best Android Gallery Apps With True Dark Mode', 'android gallery dark mode', 'listicle'],
      ['casting-photos-from-android-gallery', 'Android Gallery Apps That Cast Videos Locally', 'android gallery cast to tv', 'listicle'],
      ['best-gallery-for-burst-shots', 'Best Android Gallery Apps for Grouping Burst Shots', 'android gallery group burst shots', 'listicle'],
      ['replacing-samsung-gallery-on-android', 'Clean Alternatives to Samsung Gallery on Android', 'alternative to samsung gallery', 'comparison'],
      ['replacing-xiaomi-miui-gallery', 'Ad-Free Alternatives to Xiaomi Gallery', 'alternative to xiaomi gallery', 'comparison'],
      ['how-to-set-default-gallery-android', 'How to Set a Default Gallery App on Android', 'set default gallery app android', 'tutorial'],
    ],
  },
  {
    cluster: 'photo-privacy-security',
    category: 'Privacy & Security',
    topics: [
      ['remove-exif-gps-data-android-photos', 'How to Remove EXIF & GPS Data From Android Photos', 'remove exif data android photos', 'tutorial'],
      ['hide-private-photos-offline-android', 'Safest Ways to Hide Private Photos Offline on Android', 'hide private photos offline android', 'tutorial'],
      ['local-gallery-vs-cloud-privacy', 'Local Android Gallery vs Cloud Storage: Privacy Trade-Offs', 'local gallery vs cloud privacy', 'comparison'],
      ['android-photo-picker-permissions-explained', 'Android Photo Picker and Media Permissions Explained', 'android photo picker permissions', 'informational'],
      ['biometric-vault-for-android-photos', 'How Biometric Photo Vaults Protect Files on Android', 'biometric photo vault android', 'informational'],
      ['stop-camera-saving-gps-location', 'How to Stop Your Android Camera From Saving GPS Location', 'stop android camera saving location', 'tutorial'],
      ['what-is-exif-metadata-in-photos', 'What Is EXIF Metadata and Why Does It Matter?', 'what is exif metadata in photos', 'informational'],
      ['safe-way-to-share-kids-photos-android', 'Safe Ways to Share Family Photos Without Location Leaks', 'share photos without location android', 'tutorial'],
      ['do-messaging-apps-strip-exif-data', 'Do WhatsApp and Telegram Strip Photo EXIF Data?', 'do messaging apps strip exif data', 'informational'],
      ['encrypted-vault-vs-hidden-folder', 'Encrypted Vault vs Hidden Folder: Which Is Safer?', 'encrypted vault vs hidden folder android', 'comparison'],
      ['how-to-audit-gallery-app-permissions', 'How to Audit Gallery App Permissions on Android', 'audit gallery app permissions android', 'tutorial'],
      ['offline-ai-photo-scanning-privacy', 'Why On-Device AI Photo Scanning Protects Privacy', 'on device ai photo scanning privacy', 'informational'],
      ['protect-screenshots-of-sensitive-docs', 'How to Protect Screenshots of IDs and Receipts', 'protect sensitive screenshots android', 'tutorial'],
      ['what-happens-when-you-delete-photo-android', 'What Actually Happens When You Delete a Photo on Android', 'what happens when delete photo android', 'informational'],
      ['permanently-erase-photos-before-selling-phone', 'How to Permanently Erase Photos Before Selling Your Phone', 'permanently erase photos android', 'tutorial'],
      ['avoid-fake-calculator-vault-apps', 'Why You Should Avoid Fake Calculator Vault Apps', 'fake calculator vault app risks', 'informational'],
      ['android-scoped-storage-privacy-benefits', 'How Android Scoped Storage Protects Your Photo Library', 'android scoped storage photos', 'informational'],
      ['hide-whatsapp-media-from-gallery-privately', 'How to Hide WhatsApp Media From Your Main Gallery', 'hide whatsapp photos from gallery', 'tutorial'],
      ['lock-specific-albums-on-android', 'How to Lock Specific Photo Albums on Android', 'lock photo album android', 'tutorial'],
      ['check-if-photo-has-gps-coordinates', 'How to Check If a Photo Contains GPS Coordinates', 'check photo gps coordinates android', 'tutorial'],
      ['secure-travel-photos-on-public-wifi', 'Keeping Travel Photos Secure Without Public Wi-Fi Sync', 'secure travel photos offline android', 'informational'],
      ['zero-internet-permission-gallery-apps', 'Why Zero-Internet Gallery Apps Are Worth Considering', 'zero internet permission gallery android', 'informational'],
      ['managing-private-videos-safely-android', 'Managing Private Videos Safely on Android', 'hide private videos android', 'tutorial'],
      ['how-android-trash-api-works', 'How Android MediaStore Trash Keeps Deleted Files Safe', 'android mediastore trash api', 'informational'],
      ['strip-camera-serial-from-photos', 'Can Photos Reveal Your Phone Model and Settings?', 'can photos reveal phone model', 'informational'],
      ['backup-encrypted-vault-before-reset', 'How to Back Up Vaulted Photos Before a Factory Reset', 'backup vaulted photos android', 'tutorial'],
      ['prevent-apps-reading-all-photos', 'How to Stop Random Apps From Reading All Your Photos', 'stop apps reading all photos android', 'tutorial'],
      ['one-time-photo-access-android-14', 'Using Selected Photos Access on Android 14 and Newer', 'selected photos access android 14', 'tutorial'],
      ['privacy-risks-of-auto-cloud-backup', 'Hidden Privacy Risks of Automatic Cloud Photo Backups', 'cloud photo backup privacy risks', 'informational'],
      ['safe-photo-sharing-checklist-android', 'A 4-Step Safe Photo Sharing Checklist for Android', 'safe photo sharing checklist', 'listicle'],
      ['remove-metadata-from-batch-photos', 'How to Strip Metadata From Multiple Photos at Once', 'batch remove exif data android', 'tutorial'],
      ['secure-work-photos-personal-phone', 'Separating Work Photos From Personal Albums on Android', 'separate work photos android', 'tutorial'],
      ['why-open-source-galleries-are-trustworthy', 'Why Open-Source Galleries Are Easier to Trust', 'open source gallery security', 'informational'],
      ['disable-ai-cloud-training-on-photos', 'How to Keep Your Personal Photos Out of Cloud AI Training', 'keep photos out of ai training', 'informational'],
      ['recovering-locked-vault-access-tips', 'Tips to Never Lose Access to Your Encrypted Photo Vault', 'photo vault password tips', 'informational'],
    ],
  },
]

// Expand remaining 8 clusters programmatically with distinct, real, non-cannibalizing topics
const EXTRA_CLUSTERS: Array<{
  cluster: string
  category: string
  seeds: Array<[string, string, string, RoadmapTopic['searchIntent']]>
}> = [
  {
    cluster: 'android-storage-optimization',
    category: 'Storage Optimization',
    seeds: [
      ['free-up-android-storage-without-deleting-photos', 'Free Up Android Storage Without Deleting Memories', 'free up android storage without deleting photos', 'tutorial'],
      ['stop-whatsapp-media-bloat-android', 'How to Stop WhatsApp Media From Filling Android Storage', 'stop whatsapp media filling storage', 'tutorial'],
      ['compress-4k-videos-android-without-losing-quality', 'Compress 4K Videos on Android Without Losing Clarity', 'compress 4k video android', 'tutorial'],
      ['manage-10000-photos-on-android', 'How to Manage 10,000+ Photos Smoothly on Android', 'manage 10000 photos android', 'tutorial'],
      ['sd-card-vs-usb-otg-photo-backup', 'SD Card vs USB OTG Drive for Android Photo Backups', 'sd card vs usb otg photo backup', 'comparison'],
      ['clear-android-gallery-thumbnail-cache', 'How to Clear Bloated Gallery Thumbnail Cache Safely', 'clear gallery thumbnail cache android', 'tutorial'],
      ['heic-vs-jpg-storage-savings-android', 'How Much Storage Does HEIC Actually Save on Android?', 'heic storage savings android', 'informational'],
      ['find-and-remove-duplicate-photos-android', 'How to Find and Remove Duplicate Photos on Android', 'remove duplicate photos android', 'tutorial'],
      ['archive-old-screenshots-and-memes', 'Archiving Old Screenshots and Memes to Reclaim Space', 'clean up screenshots android', 'tutorial'],
      ['50mp-200mp-camera-mode-storage-cost', 'When 50MP and 200MP Camera Modes Waste Storage', '50mp 200mp photo file size android', 'informational'],
    ],
  },
  {
    cluster: 'gallery-troubleshooting',
    category: 'Troubleshooting',
    topics: [],
    seeds: [
      ['fix-photos-not-showing-in-android-gallery', 'Why Photos Are Not Showing in Android Gallery (Fixes)', 'photos not showing in android gallery', 'troubleshooting'],
      ['fix-nomedia-file-hiding-photos', 'How .nomedia Files Hide Photos and How to Fix Them', 'nomedia file hiding photos android', 'troubleshooting'],
      ['fix-corrupted-thumbnail-cache-android', 'Fixing Corrupted or Gray Thumbnails in Android Gallery', 'corrupted thumbnails android gallery', 'troubleshooting'],
      ['fix-laggy-android-gallery-scrolling', 'How to Fix Laggy Scrolling in Your Android Gallery', 'laggy android gallery scrolling fix', 'troubleshooting'],
      ['recover-accidentally-deleted-photos-android', 'How to Recover Accidentally Deleted Photos on Android', 'recover deleted photos android', 'troubleshooting'],
      ['heic-images-not-opening-android-fix', 'HEIC Images Not Opening on Android? Quick Fixes', 'heic not opening on android', 'troubleshooting'],
      ['fix-wrong-date-order-in-android-gallery', 'Fixing Photos Appearing in the Wrong Date Order', 'photos wrong date order android gallery', 'troubleshooting'],
      ['video-no-sound-in-gallery-player', 'Why Some Videos Have No Sound in Android Gallery', 'video no sound android gallery', 'troubleshooting'],
      ['sd-card-photos-disappearing-android', 'Why SD Card Photos Keep Disappearing on Android', 'sd card photos disappearing android', 'troubleshooting'],
      ['fix-duplicate-albums-after-transfer', 'Fixing Duplicate Albums After Switching Android Phones', 'duplicate albums after phone transfer', 'troubleshooting'],
    ],
  } as never,
  {
    cluster: 'mobile-photo-editing',
    category: 'Photo Editing',
    seeds: [
      ['quick-android-photo-editing-workflow', 'A 60-Second Android Photo Editing Workflow', 'quick android photo editing workflow', 'tutorial'],
      ['best-aspect-ratios-instagram-reels-youtube', 'Best Aspect Ratios for Instagram, Reels, and Thumbnails', 'best aspect ratios instagram youtube', 'informational'],
      ['fix-backlit-phone-photos-contrast', 'How to Fix Backlit Phone Photos With Exposure and Contrast', 'fix backlit phone photos', 'tutorial'],
      ['straighten-horizon-and-crop-composition', 'Straightening Horizons and Cropping for Cleaner Shots', 'crop and straighten photos android', 'tutorial'],
      ['color-temperature-warm-vs-cool-edits', 'Warm vs Cool Color Balance: When to Use Each', 'warm vs cool photo editing', 'informational'],
      ['non-destructive-photo-edits-explained', 'Why Non-Destructive Edit Backups Matter on Mobile', 'non destructive photo editing android', 'informational'],
      ['black-and-white-mobile-photo-tips', 'Making Monochrome Mobile Photos Pop Without Clipping', 'black and white photo editing tips', 'tutorial'],
      ['markup-and-annotate-screenshots-android', 'Marking Up and Annotating Screenshots Cleanly on Android', 'markup screenshots android', 'tutorial'],
      ['avoid-over-saturating-landscape-photos', 'How to Avoid Over-Saturating Landscape Photos', 'avoid oversaturating photos', 'tutorial'],
      ['batch-rotate-and-resize-images-android', 'Rotating and Resizing Images Quickly on Android', 'rotate resize images android', 'tutorial'],
    ],
  },
  {
    cluster: 'media-formats-explained',
    category: 'Formats Explained',
    seeds: [
      ['heic-vs-jpg-on-android-explained', 'HEIC vs JPG on Android: Which Should You Shoot?', 'heic vs jpg android', 'comparison'],
      ['raw-dng-vs-jpeg-smartphone-cameras', 'RAW (DNG) vs JPEG on Smartphone Cameras', 'raw dng vs jpeg android', 'comparison'],
      ['webp-vs-avif-for-mobile-images', 'WebP vs AVIF: Modern Image Formats Explained Simply', 'webp vs avif explained', 'comparison'],
      ['mp4-vs-mkv-video-containers-android', 'MP4 vs MKV on Android: Compatibility and Playback', 'mp4 vs mkv android', 'comparison'],
      ['hdr10-plus-photos-and-videos-android', 'What HDR10+ Photos and Videos Mean on Android Screens', 'hdr10 plus photos android', 'informational'],
      ['lossless-vs-lossy-image-compression', 'Lossless vs Lossy Compression: Practical Differences', 'lossless vs lossy image compression', 'informational'],
      ['google-motion-photos-format-explained', 'How Google Motion Photos and Micro Videos Work', 'motion photos android explained', 'informational'],
      ['360-panorama-equirectangular-format', 'How 360° Equirectangular Panoramas Work in Galleries', '360 equirectangular panorama', 'informational'],
      ['why-raw-plus-jpg-pairs-appear-twice', 'Why RAW+JPG Pairs Appear Twice in Some Galleries', 'raw plus jpg pairs android', 'informational'],
      ['png-vs-jpg-for-screenshots-android', 'PNG vs JPG for Android Screenshots and Graphics', 'png vs jpg screenshots', 'comparison'],
    ],
  },
  {
    cluster: 'photo-organization-habits',
    category: 'Organization Habits',
    seeds: [
      ['monthly-10-minute-photo-declutter-routine', 'A 10-Minute Monthly Photo Declutter Routine', 'monthly photo declutter routine', 'tutorial'],
      ['album-naming-system-that-works', 'An Album Naming System That Actually Scales', 'photo album naming system', 'tutorial'],
      ['organizing-receipts-and-documents-android', 'Organizing Receipts, IDs, and Documents on Android', 'organize receipts photos android', 'tutorial'],
      ['travel-photography-organization-workflow', 'How to Organize Travel Photos Before You Fly Home', 'organize travel photos android', 'tutorial'],
      ['merging-subfolders-by-name-cleanly', 'Merging Duplicate Subfolders Into Clean Collections', 'merge photo folders android', 'tutorial'],
      ['pinning-frequently-used-albums-top', 'Using Pinned Albums for Instant Daily Access', 'pin photo albums android', 'tutorial'],
      ['curating-yearly-favorites-collection', 'Building a Yearly Favorites Collection in 5 Minutes', 'curate favorite photos android', 'tutorial'],
      ['ignoring-telegram-and-app-cache-folders', 'Which App Media Folders You Should Ignore in Gallery', 'ignore app folders in gallery', 'listicle'],
      ['backing-up-dcim-to-external-ssd', 'Backing Up Your DCIM Folder to an External SSD', 'backup dcim to external ssd', 'tutorial'],
      ['decluttering-burst-shots-after-events', 'Cleaning Up Burst Shots After Concerts and Events', 'clean up burst shots android', 'tutorial'],
    ],
  },
  {
    cluster: 'android-os-brand-guides',
    category: 'Android Guides',
    seeds: [
      ['android-15-16-media-permissions-guide', 'Android 15 & 16 Media Permissions: What Changed', 'android 15 media permissions', 'informational'],
      ['pixel-camera-motion-photos-gallery-tips', 'Pixel Camera & Motion Photos Tips for Clean Galleries', 'pixel motion photos gallery', 'tutorial'],
      ['samsung-one-ui-gallery-vs-open-source', 'Samsung One UI Gallery vs Open-Source Alternatives', 'samsung gallery vs open source', 'comparison'],
      ['xiaomi-hyperos-gallery-ad-free-setup', 'Making Xiaomi HyperOS Photo Browsing Ad-Free', 'xiaomi hyperos gallery ad free', 'tutorial'],
      ['motorola-hello-ui-gallery-replacement', 'Best Clean Gallery Replacement for Motorola Phones', 'motorola gallery replacement', 'listicle'],
      ['oneplus-oxygenos-photo-organization-tips', 'Organizing Photos Cleanly on OnePlus OxygenOS', 'oneplus oxygenos photo organization', 'tutorial'],
      ['understanding-dcim-pictures-downloads-folders', 'DCIM vs Pictures vs Downloads on Android Explained', 'dcim vs pictures vs downloads android', 'informational'],
      ['transferring-local-albums-to-new-android', 'Transferring Local Albums to a New Android Phone', 'transfer local photo albums android', 'tutorial'],
      ['using-android-system-photo-picker', 'How Android System Photo Picker Improves Privacy', 'android system photo picker', 'informational'],
      ['why-android-11-minimum-matters-for-galleries', 'Why Android 11+ APIs Matter for Modern Galleries', 'android 11 scoped storage gallery', 'informational'],
    ],
  },
  {
    cluster: 'trending-mobile-workflows',
    category: 'Mobile Workflows',
    seeds: [
      ['organizing-ai-generated-images-on-android', 'Organizing AI-Generated Images Separately From Camera Shots', 'organize ai images android', 'tutorial'],
      ['digital-minimalism-local-first-phone-apps', 'Local-First Digital Minimalism on Your Android Phone', 'local first android apps', 'informational'],
      ['offline-first-mobile-apps-2026-trend', 'Why Offline-First Mobile Apps Are Growing in 2026', 'offline first mobile apps', 'informational'],
      ['managing-high-bitrate-4k60-videos-mobile', 'Managing High-Bitrate 4K60 Videos on Mobile Storage', 'manage 4k60 videos android', 'informational'],
      ['casting-family-slideshows-without-cloud', 'Casting Family Photo Slideshows Over Local Wi-Fi', 'cast photos local wifi android', 'tutorial'],
      ['clip-ai-models-running-on-phone', 'How CLIP AI Models Understand Photos Locally on Phones', 'clip ai model on android', 'informational'],
      ['preserving-live-photos-when-switching-ios-android', 'Preserving Motion & Live Photos When Switching to Android', 'live photos ios to android', 'tutorial'],
      ['geotagged-travel-maps-without-google-timeline', 'Browsing Geotagged Travel Photos Without Cloud Timelines', 'geotagged photo map android', 'informational'],
      ['fast-media-triage-after-shoot', 'Fast Photo Triage on Android After a Weekend Shoot', 'photo triage android', 'tutorial'],
      ['open-source-android-ecosystem-2026', 'Why Open-Source Android Utilities Outlast Ad-Supported Apps', 'open source android apps 2026', 'informational'],
    ],
  },
  {
    cluster: 'galaxy-app-guides',
    category: 'Galaxy Guides',
    seeds: [
      ['getting-started-with-galaxy-android-gallery', 'Getting Started With Galaxy: Setup and First-Run Guide', 'galaxy android gallery setup', 'tutorial'],
      ['how-to-use-on-device-ai-search-in-galaxy', 'Using On-Device AI Search in Galaxy (100% Offline)', 'galaxy app ai search', 'tutorial'],
      ['setting-up-encrypted-vault-in-galaxy', 'How to Set Up the Encrypted Vault in Galaxy', 'galaxy app encrypted vault', 'tutorial'],
      ['viewing-360-panoramas-in-galaxy', 'Viewing 360° Panoramas With Gyroscope Controls in Galaxy', 'galaxy app 360 panorama', 'tutorial'],
      ['casting-videos-with-fcast-in-galaxy', 'Casting Videos to Your TV With FCast in Galaxy', 'galaxy app fcast', 'tutorial'],
      ['customizing-material-3-palettes-in-galaxy', 'Customizing Material 3 Color Palettes in Galaxy', 'galaxy app material 3 themes', 'tutorial'],
      ['editing-photos-and-keeping-backups-in-galaxy', 'Editing Photos and Keeping Backups in Galaxy', 'galaxy app photo editor', 'tutorial'],
      ['merging-subfolders-and-pinning-albums-in-galaxy', 'Merging Subfolders and Pinning Albums in Galaxy', 'galaxy app merge albums', 'tutorial'],
      ['exploring-geotagged-memories-map-in-galaxy', 'Exploring Geotagged Memories on the Galaxy Map', 'galaxy app location map', 'tutorial'],
      ['verifying-galaxy-apk-releases-on-github', 'How to Verify Official Galaxy APK Releases on GitHub', 'verify galaxy apk github', 'tutorial'],
    ],
  },
]

function main() {
  const topics: RoadmapTopic[] = []
  const seenSlugs = new Set<string>()

  for (const c of CLUSTERS) {
    for (const [slug, title, primaryKeyword, searchIntent] of c.topics) {
      if (seenSlugs.has(slug)) continue
      seenSlugs.add(slug)
      topics.push({
        slug,
        title,
        primaryKeyword,
        secondaryKeywords: [primaryKeyword, `${c.category.toLowerCase()} android`],
        category: c.category,
        searchIntent,
        cluster: c.cluster,
        status:
          slug === 'best-offline-gallery-apps-android' ||
          slug === 'remove-exif-gps-data-android-photos'
            ? 'published'
            : 'planned',
        internalLinks: [],
      })
    }
  }

  for (const ec of EXTRA_CLUSTERS) {
    const variations = [
      '',
      'guide',
      'checklist',
      'tips',
    ]
    for (let i = 0; i < ec.seeds.length; i++) {
      const [baseSlug, baseTitle, baseKw, intent] = ec.seeds[i]
      // Add primary seed
      if (!seenSlugs.has(baseSlug)) {
        seenSlugs.add(baseSlug)
        topics.push({
          slug: baseSlug,
          title: baseTitle,
          primaryKeyword: baseKw,
          secondaryKeywords: [baseKw, `${ec.category.toLowerCase()} tips`],
          category: ec.category,
          searchIntent: intent,
          cluster: ec.cluster,
          status: 'planned',
          internalLinks: [],
        })
      }
      // Add 25 more distinct angle topics per cluster to reach ~350 total
      for (let v = 1; v < variations.length; v++) {
        if (topics.length >= 350) break
        const suffix = variations[v]
        const slug = `${baseSlug}-${suffix}`
        if (seenSlugs.has(slug)) continue
        seenSlugs.add(slug)
        const label =
          suffix === 'guide'
            ? 'Step-by-Step Guide'
            : suffix === 'checklist'
              ? 'Quick Checklist'
              : 'Practical Tips'
        topics.push({
          slug,
          title: `${baseTitle.replace(/\(.*?\)/g, '').trim()}: ${label}`,
          primaryKeyword: `${baseKw} ${suffix}`,
          secondaryKeywords: [baseKw, `${ec.category.toLowerCase()} ${suffix}`],
          category: ec.category,
          searchIntent: intent,
          cluster: ec.cluster,
          status: 'planned',
          internalLinks: [],
        })
      }
    }
  }

  // Assign 3 internal links per topic within same cluster
  const byCluster = new Map<string, string[]>()
  for (const t of topics) {
    if (!byCluster.has(t.cluster)) byCluster.set(t.cluster, [])
    byCluster.get(t.cluster)!.push(t.slug)
  }
  for (const t of topics) {
    const peers = (byCluster.get(t.cluster) || []).filter((s) => s !== t.slug)
    t.internalLinks = peers.slice(0, 3)
  }

  const outPath = path.resolve(process.cwd(), 'content/blog-roadmap.json')
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        totalTopics: topics.length,
        clusters: Array.from(byCluster.keys()),
        topics,
      },
      null,
      2
    ),
    'utf8'
  )

  console.log(`Generated content/blog-roadmap.json with ${topics.length} unique topics across ${byCluster.size} clusters.`)
}

main()
