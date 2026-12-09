export type FeatureCategory =
  | 'All'
  | 'Viewing & Speed'
  | 'Pro Editor'
  | 'Organization'
  | 'Privacy & AI'

export interface GalaxyFeature {
  id: string
  title: string
  summary: string
  category: Exclude<FeatureCategory, 'All'>
  pastel: string
  iconName:
    | 'Images'
    | 'Compass'
    | 'PlayCircle'
    | 'Cast'
    | 'Sparkles'
    | 'MapPin'
    | 'Search'
    | 'Palette'
    | 'FolderKanban'
    | 'Lock'
    | 'SlidersHorizontal'
    | 'Film'
    | 'Info'
    | 'Trash2'
    | 'Heart'
    | 'CheckSquare'
    | 'Zap'
    | 'EyeOff'
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  'All',
  'Viewing & Speed',
  'Pro Editor',
  'Organization',
  'Privacy & AI',
]

export const GALAXY_FEATURES: GalaxyFeature[] = [
  {
    id: 'timeline',
    title: 'Date-Grouped Timeline',
    summary:
      'Browse photos and videos in crisp grid or mosaic layouts with ultra-smooth thumbnail scrolling.',
    category: 'Viewing & Speed',
    pastel: 'bg-[#FFF3B0]',
    iconName: 'Images',
  },
  {
    id: 'panorama',
    title: '360° Panorama Viewer',
    summary:
      'OpenGL spherical and cylindrical projections with touch, gyroscope, and compass overlay.',
    category: 'Viewing & Speed',
    pastel: 'bg-[#E5D9FF]',
    iconName: 'Compass',
  },
  {
    id: 'motion-photo',
    title: 'Motion Photo Playback',
    summary:
      'Plays Google Motion Photos, Samsung Live Photos, and Micro Videos with a filmstrip scrubber.',
    category: 'Viewing & Speed',
    pastel: 'bg-[#FFD6E4]',
    iconName: 'PlayCircle',
  },
  {
    id: 'fcast',
    title: 'FCast Local Casting',
    summary:
      'Cast photos and videos to nearby TVs and devices over local Wi-Fi using mDNS discovery.',
    category: 'Viewing & Speed',
    pastel: 'bg-[#D6EEFF]',
    iconName: 'Cast',
  },
  {
    id: 'ai-categories',
    title: 'On-Device AI Categories',
    summary:
      'Optional CLIP ONNX models classify your library locally with zero cloud uploads and 100% privacy.',
    category: 'Privacy & AI',
    pastel: 'bg-[#D7F9E9]',
    iconName: 'Sparkles',
  },
  {
    id: 'smart-search',
    title: 'Natural Language Search',
    summary:
      'Search by scene description, camera model, night shots, panoramas, or visual similarity.',
    category: 'Privacy & AI',
    pastel: 'bg-[#FFF3B0]',
    iconName: 'Search',
  },
  {
    id: 'map-viewer',
    title: 'Interactive Location Map',
    summary:
      'Explore geotagged memories on a clustered MapLibre world map sorted by where they happened.',
    category: 'Organization',
    pastel: 'bg-[#D6EEFF]',
    iconName: 'MapPin',
  },
  {
    id: 'vault',
    title: 'Encrypted Media Vault',
    summary:
      'Lock sensitive albums and files behind biometric authentication or a custom vault password.',
    category: 'Privacy & AI',
    pastel: 'bg-[#FFD6E4]',
    iconName: 'Lock',
  },
  {
    id: 'photo-editor',
    title: 'Built-In Photo Editor',
    summary:
      'Crop, rotate, apply filters, tune brightness and contrast, draw markup, and keep edit backups.',
    category: 'Pro Editor',
    pastel: 'bg-[#E5D9FF]',
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'exoplayer',
    title: 'Media3 Video Player',
    summary:
      'Custom ExoPlayer video engine with frame-accurate seeking, gesture controls, and smooth playback.',
    category: 'Viewing & Speed',
    pastel: 'bg-[#D7F9E9]',
    iconName: 'Film',
  },
  {
    id: 'albums-groups',
    title: 'Albums, Groups & Merge',
    summary:
      'Organize folders into custom collections, pin favorites to the top, and merge subfolders by name.',
    category: 'Organization',
    pastel: 'bg-[#FFF3B0]',
    iconName: 'FolderKanban',
  },
  {
    id: 'material-themes',
    title: 'Custom Material 3 Palettes',
    summary:
      'Switch between wallpaper-derived dynamic colors, preset palettes, and true light or dark mode.',
    category: 'Viewing & Speed',
    pastel: 'bg-[#E5D9FF]',
    iconName: 'Palette',
  },
  {
    id: 'exif-viewer',
    title: 'Full EXIF & Metadata',
    summary:
      'Inspect camera lens, ISO, aperture, shutter speed, dimensions, storage path, and edit descriptions.',
    category: 'Pro Editor',
    pastel: 'bg-[#D6EEFF]',
    iconName: 'Info',
  },
  {
    id: 'raw-burst',
    title: 'RAW+JPG & Burst Grouping',
    summary:
      'Automatically pairs RAW+JPG captures, burst sequences, and edited copies to keep timelines tidy.',
    category: 'Organization',
    pastel: 'bg-[#D7F9E9]',
    iconName: 'Zap',
  },
  {
    id: 'recycle-bin',
    title: 'Safe Trash & Restore',
    summary:
      'Deleted items move to Trash first so you can restore accidental removals anytime with one tap.',
    category: 'Privacy & AI',
    pastel: 'bg-[#FFD6E4]',
    iconName: 'Trash2',
  },
  {
    id: 'favorites',
    title: 'Instant Favorites Hub',
    summary:
      'Heart your best shots from anywhere and jump straight to your curated collection from the top bar.',
    category: 'Organization',
    pastel: 'bg-[#FFD6E4]',
    iconName: 'Heart',
  },
  {
    id: 'multi-select',
    title: 'Smart Multi-Select Actions',
    summary:
      'Batch-select items with a configurable action sheet and optional right-aligned one-handed mode.',
    category: 'Pro Editor',
    pastel: 'bg-[#FFF3B0]',
    iconName: 'CheckSquare',
  },
  {
    id: 'ignored-albums',
    title: 'Ignored Folders & Zero Ads',
    summary:
      'Hide cluttered app folders from your main timeline with zero ads, zero trackers, and pure speed.',
    category: 'Privacy & AI',
    pastel: 'bg-[#E5D9FF]',
    iconName: 'EyeOff',
  },
]
