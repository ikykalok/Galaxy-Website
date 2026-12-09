export interface FaqItem {
  id: string
  question: string
  answer: string
  accent: string
}

export const GALAXY_FAQS: FaqItem[] = [
  {
    id: 'free-ads',
    question: 'Is Galaxy really free and completely ad-free?',
    answer:
      'Yes. Galaxy is 100% free, open-source (Apache-2.0), and contains zero ads, zero popups, and zero analytics trackers.',
    accent: 'bg-[#FFF3B0]',
  },
  {
    id: 'auto-updates',
    question: 'How does the automatic APK download on this website work?',
    answer:
      'Every time you visit, this site checks the official GitHub Releases API for ikykalok/Galaxy-Website-And-APK and binds all download buttons to the newest verified .apk release automatically.',
    accent: 'bg-[#E5D9FF]',
  },
  {
    id: 'apk-safety',
    question: 'Is the APK safe to install if Android shows a sideload warning?',
    answer:
      'Yes. Android shows a standard "Unknown sources" prompt for any app installed outside the Play Store. You can verify every release directly on our public GitHub Releases page.',
    accent: 'bg-[#D7F9E9]',
  },
  {
    id: 'offline-privacy',
    question: 'Do my photos or AI searches ever leave my phone?',
    answer:
      'Never. Your media stays strictly on your device. Even the optional CLIP AI search and categorization models run 100% locally via ONNX Runtime without internet access.',
    accent: 'bg-[#FFD6E4]',
  },
  {
    id: 'android-version',
    question: 'Which Android versions are supported?',
    answer:
      'Galaxy requires Android 11 (API 30) or higher to support modern Scoped Storage, native Trash/Restore APIs, and smooth Jetpack Compose performance.',
    accent: 'bg-[#D6EEFF]',
  },
  {
    id: 'formats-editor',
    question: 'What media formats and editing tools are included?',
    answer:
      'Galaxy supports JPEG, PNG, WebP, HEIC, RAW+JPG pairs, 360° panoramas, Motion Photos, and MP4/MKV/WebM videos, plus a built-in editor for crop, rotate, filters, markup, and backups.',
    accent: 'bg-[#FFF3B0]',
  },
  {
    id: 'report-bugs',
    question: 'How can I report a bug or suggest a new feature?',
    answer:
      'Open an issue on our GitHub repository (ikykalok/Galaxy-Website-And-APK) or reach out on Instagram. Community feedback directly shapes upcoming releases.',
    accent: 'bg-[#E5D9FF]',
  },
]
