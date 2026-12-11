import React, { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Cast,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Copy,
  Download,
  FlipHorizontal,
  FolderPlus,
  Grid2X2,
  Grid3X3,
  Heart,
  Image as ImageIcon,
  Info,
  Layers,
  LayoutGrid,
  Lock,
  Moon,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  Unlock,
  Wifi,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { type DemoPhoto, INITIAL_DEMO_PHOTOS } from '../data/demoMedia'
import type { ReleaseInfo } from '../hooks/useLatestRelease'
import { useAppToast } from '../context/DownloadToastContext'

type PhoneTab = 'photos' | 'albums' | 'library'
type FilterPreset = 'Original' | 'Vivid' | 'Mono' | 'Warm' | 'Cool' | 'Vintage'

interface PhotoEditState {
  preset: FilterPreset
  brightness: number
  contrast: number
  saturate: number
  rotate: number
  flipX: boolean
}

const DEFAULT_EDIT: PhotoEditState = {
  preset: 'Original',
  brightness: 100,
  contrast: 100,
  saturate: 100,
  rotate: 0,
  flipX: false,
}

const PRESET_VALUES: Record<FilterPreset, Partial<PhotoEditState>> = {
  Original: { brightness: 100, contrast: 100, saturate: 100 },
  Vivid: { brightness: 104, contrast: 118, saturate: 138 },
  Mono: { brightness: 102, contrast: 122, saturate: 0 },
  Warm: { brightness: 105, contrast: 106, saturate: 118 },
  Cool: { brightness: 100, contrast: 110, saturate: 92 },
  Vintage: { brightness: 96, contrast: 92, saturate: 78 },
}

function buildFilterCss(edit?: PhotoEditState): string {
  if (!edit) return 'none'
  const sepia = edit.preset === 'Warm' ? 0.22 : edit.preset === 'Vintage' ? 0.35 : 0
  const hue = edit.preset === 'Cool' ? '-12deg' : '0deg'
  return `brightness(${edit.brightness}%) contrast(${edit.contrast}%) saturate(${edit.saturate}%) sepia(${sepia}) hue-rotate(${hue})`
}

export function VirtualGalaxyPhone({
  latest,
}: {
  latest: ReleaseInfo
}) {
  const { notifyDownload } = useAppToast()

  const [photos, setPhotos] = useState<DemoPhoto[]>(INITIAL_DEMO_PHOTOS)
  const [trashedIds, setTrashedIds] = useState<string[]>([])
  const [customAlbums, setCustomAlbums] = useState<string[]>([])
  const [editsById, setEditsById] = useState<Record<string, PhotoEditState>>({})

  const [activeTab, setActiveTab] = useState<PhoneTab>('photos')
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null)
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3)
  const [darkMode, setDarkMode] = useState(false)

  const [viewerPhotoId, setViewerPhotoId] = useState<string | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [showExif, setShowExif] = useState(false)
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null)
  const [draftEdit, setDraftEdit] = useState<PhotoEditState>(DEFAULT_EDIT)

  const [showSettings, setShowSettings] = useState(false)
  const [showTrashSheet, setShowTrashSheet] = useState(false)
  const [showVaultSheet, setShowVaultSheet] = useState(false)
  const [vaultUnlocked, setVaultUnlocked] = useState(false)
  const [vaultPin, setVaultPin] = useState('')
  const [showNewAlbumModal, setShowNewAlbumModal] = useState(false)
  const [newAlbumName, setNewAlbumName] = useState('')
  const [phoneBanner, setPhoneBanner] = useState<string | null>(null)

  const showPhoneNote = (msg: string) => {
    setPhoneBanner(msg)
    setTimeout(() => {
      setPhoneBanner((curr) => (curr === msg ? null : curr))
    }, 2200)
  }

  const activePhotos = useMemo(
    () => photos.filter((p) => !trashedIds.includes(p.id)),
    [photos, trashedIds]
  )

  const trashedPhotos = useMemo(
    () => photos.filter((p) => trashedIds.includes(p.id)),
    [photos, trashedIds]
  )

  const filteredPhotos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return activePhotos.filter((p) => {
      if (favoritesOnly && !p.isFavorite) return false
      if (selectedAlbum && p.album !== selectedAlbum) return false
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.album.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.camera.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [activePhotos, favoritesOnly, selectedAlbum, searchQuery])

  const groupedPhotos = useMemo(() => {
    const groups: Record<string, DemoPhoto[]> = {}
    for (const p of filteredPhotos) {
      if (!groups[p.dateGroup]) groups[p.dateGroup] = []
      groups[p.dateGroup].push(p)
    }
    return Object.entries(groups)
  }, [filteredPhotos])

  const albums = useMemo(() => {
    const base = ['Travel', 'Architecture', 'Camera', 'Minimal']
    const allNames = Array.from(new Set([...base, ...customAlbums]))
    return allNames.map((name) => {
      const items = activePhotos.filter((p) => p.album === name)
      return {
        name,
        count: items.length,
        cover: items[0]?.url || activePhotos[0]?.url,
      }
    })
  }, [activePhotos, customAlbums])

  const viewerPhoto = useMemo(
    () => activePhotos.find((p) => p.id === viewerPhotoId) || null,
    [activePhotos, viewerPhotoId]
  )

  const viewerIndex = useMemo(
    () => filteredPhotos.findIndex((p) => p.id === viewerPhotoId),
    [filteredPhotos, viewerPhotoId]
  )

  const toggleFavorite = (id: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p))
    )
  }

  const moveToTrash = (id: string) => {
    setTrashedIds((prev) => [...prev, id])
    setViewerPhotoId(null)
    setShowExif(false)
    showPhoneNote('Moved to Trash (restore in Library)')
  }

  const duplicatePhoto = (photo: DemoPhoto) => {
    const copy: DemoPhoto = {
      ...photo,
      id: `${photo.id}-copy-${Date.now()}`,
      title: `${photo.title} (Copy)`,
      dateGroup: 'Today',
    }
    setPhotos((prev) => [copy, ...prev])
    showPhoneNote('Saved a copy to Today')
  }

  const openEditor = (id: string) => {
    setDraftEdit(editsById[id] || DEFAULT_EDIT)
    setEditingPhotoId(id)
  }

  const saveEditor = () => {
    if (!editingPhotoId) return
    setEditsById((prev) => ({ ...prev, [editingPhotoId]: draftEdit }))
    setEditingPhotoId(null)
    showPhoneNote('Edits saved to gallery')
  }

  const handleCreateAlbum = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newAlbumName.trim()
    if (!trimmed) return
    if (!customAlbums.includes(trimmed)) {
      setCustomAlbums((prev) => [...prev, trimmed])
    }
    setNewAlbumName('')
    setShowNewAlbumModal(false)
    showPhoneNote(`Created "${trimmed}" album`)
  }

  const bgMain = darkMode ? 'bg-[#141418] text-[#F5F5F7]' : 'bg-[#FAF9F6] text-[#111111]'
  const bgSurface = darkMode ? 'bg-[#202028] text-[#F5F5F7]' : 'bg-[#ECECEF] text-[#111111]'
  const bgCard = darkMode ? 'bg-[#23232D] text-[#F5F5F7]' : 'bg-white text-[#111111]'
  const mutedText = darkMode ? 'text-[#A1A1AA]' : 'text-[#555555]'

  return (
    <section
      id="live-demo"
      className="relative mx-auto mt-16 w-full max-w-5xl scroll-mt-24 px-5 sm:mt-24 sm:px-8"
    >
      {/* Editorial Section Header */}
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <div className="mx-auto flex max-w-xs items-center justify-center gap-3">
          <span className="h-px flex-1 bg-[#2B3325]/20" />
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5F6D56]">
            Interactive Preview
          </span>
          <span className="h-px flex-1 bg-[#2B3325]/20" />
        </div>
        <h2 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-[#2B3325] sm:text-5xl">
          Try Galaxy in Your Browser
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#5F6D56] sm:text-base">
          Tap any photo to zoom, rotate, apply filters, switch to dark mode, or
          unlock the encrypted vault (PIN: 1234).
        </p>
      </div>

      <div className="relative">
      {/* Subtle Editorial Hint Pills around the phone */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-2 top-24 z-20 hidden rounded-full border border-[#2B3325]/25 bg-[#ECEFD9]/95 px-4 py-2 text-xs font-normal text-[#2B3325] shadow-sm backdrop-blur-sm lg:flex lg:items-center lg:gap-2"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#3F5036]" strokeWidth={1.6} />
        Tap any photo to zoom &amp; edit
      </motion.div>

      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="pointer-events-none absolute -right-2 top-52 z-20 hidden rounded-full border border-[#2B3325]/25 bg-[#ECEFD9]/95 px-4 py-2 text-xs font-normal text-[#2B3325] shadow-sm backdrop-blur-sm lg:flex lg:items-center lg:gap-2"
      >
        <Moon className="h-3.5 w-3.5 text-[#3F5036]" strokeWidth={1.6} />
        Try Dark Mode inside
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute -left-4 bottom-32 z-20 hidden rounded-full border border-[#2B3325]/25 bg-[#ECEFD9]/95 px-4 py-2 text-xs font-normal text-[#2B3325] shadow-sm backdrop-blur-sm lg:flex lg:items-center lg:gap-2"
      >
        <Lock className="h-3.5 w-3.5 text-[#3F5036]" strokeWidth={1.6} />
        Vault PIN: 1234
      </motion.div>

      {/* Smartphone Frame */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[370px] rounded-[44px] border border-[#2B3325]/40 bg-[#2B3325] p-2.5 shadow-[0_28px_60px_rgba(43,51,37,0.2)] sm:max-w-[390px]"
      >
        {/* Inner Phone Screen */}
        <div
          className={`relative flex h-[690px] w-full flex-col overflow-hidden rounded-[34px] border border-[#2B3325]/20 transition-colors duration-300 ${bgMain}`}
        >
          {/* Android Status Bar */}
          <div className="flex shrink-0 items-center justify-between px-5 pt-3 pb-2 text-[11px] font-bold">
            <div className="flex items-center gap-1.5">
              <span>18:20</span>
              <img
                src="/galaxy-logo.png"
                alt="Galaxy status icon"
                className="h-3.5 w-3.5 rounded-sm border border-[#111111]/40 object-contain"
              />
            </div>
            {/* Punch-hole camera */}
            <div className="h-3.5 w-3.5 rounded-full bg-[#111111]" />
            <div className="flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5" strokeWidth={2.4} />
              <div className="flex items-center gap-0.5">
                <span className="text-[10px]">5G</span>
                <div className="h-2.5 w-4 rounded-[3px] border border-current p-[1px]">
                  <div className="h-full w-3/4 rounded-[1px] bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Galaxy App Top Bar (Matches screenshot 2.png) */}
          <div className="flex shrink-0 items-center gap-2 px-3.5 py-2">
            <div
              className={`flex flex-1 items-center gap-2 rounded-full px-3.5 py-2 transition-colors ${bgSurface}`}
            >
              <Search className={`h-4 w-4 shrink-0 ${mutedText}`} strokeWidth={2.2} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search photos, places..."
                className="w-full bg-transparent text-xs font-medium outline-none placeholder:text-current/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5 opacity-60" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              title="Toggle Favorites"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform active:scale-90 ${
                favoritesOnly
                  ? 'bg-[#FFD6E4] text-[#E11D48] ring-2 ring-[#111111]'
                  : darkMode
                    ? 'bg-[#2C334D] text-[#93C5FD]'
                    : 'bg-[#C7D7F5] text-[#1E3A8A]'
              }`}
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={2.3}
                fill={favoritesOnly ? 'currentColor' : 'none'}
              />
            </button>

            <button
              type="button"
              onClick={() => setShowSettings(true)}
              title="App Settings"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform active:scale-90 ${
                darkMode
                  ? 'bg-[#352E4D] text-[#DDD6FE]'
                  : 'bg-[#DDD3F8] text-[#3B0764]'
              }`}
            >
              <Settings className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>

          {/* Active Album Filter Banner */}
          {selectedAlbum && (
            <div className="mx-3.5 mb-2 flex items-center justify-between rounded-xl bg-[#E5D9FF] px-3 py-1.5 text-xs font-bold text-[#111111]">
              <span>Album: {selectedAlbum}</span>
              <button
                type="button"
                onClick={() => setSelectedAlbum(null)}
                className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px]"
              >
                All <X className="h-3 w-3" />
              </button>
            </div>
          )}

          {/* Main Scrollable Content */}
          <div className="phone-scroll flex-1 overflow-y-auto px-3.5 pb-24">
            <AnimatePresence mode="wait">
              {activeTab === 'photos' && (
                <motion.div
                  key="tab-photos"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  {/* What's new / Galaxy Banner matching 2.png */}
                  {!searchQuery && !selectedAlbum && !favoritesOnly && (
                    <div
                      className={`mb-3.5 flex items-center justify-between rounded-2xl p-3.5 ${
                        darkMode
                          ? 'bg-gradient-to-br from-[#272738] to-[#1F2436]'
                          : 'bg-gradient-to-br from-[#E2E6FA] to-[#EDE9FE]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src="/galaxy-logo.png"
                          alt="Galaxy logo"
                          className="h-10 w-10 rounded-xl border-[1.5px] border-[#111111] object-contain"
                        />
                        <div>
                          <span className="inline-block rounded-full bg-[#3B4261] px-2 py-0.5 text-[10px] font-bold text-white">
                            {latest.version}
                          </span>
                          <p className="font-display text-sm font-bold leading-tight mt-0.5">
                            Galaxy Preview
                          </p>
                          <p className={`text-[11px] ${mutedText}`}>
                            Tap any item to view or edit
                          </p>
                        </div>
                      </div>

                      {/* Grid Density Toggle */}
                      <button
                        type="button"
                        onClick={() =>
                          setGridCols((c) => (c === 3 ? 4 : c === 4 ? 2 : 3))
                        }
                        title="Switch Grid Columns"
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border border-[#111111]/20 ${bgCard}`}
                      >
                        {gridCols === 2 ? (
                          <Grid2X2 className="h-4 w-4" />
                        ) : gridCols === 3 ? (
                          <Grid3X3 className="h-4 w-4" />
                        ) : (
                          <LayoutGrid className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  )}

                  {groupedPhotos.length === 0 ? (
                    <div className="py-16 text-center">
                      <p className="font-display text-sm font-bold">No matching media</p>
                      <p className={`mt-1 text-xs ${mutedText}`}>
                        Try clearing your search or favorite filter.
                      </p>
                    </div>
                  ) : (
                    groupedPhotos.map(([groupName, items]) => (
                      <div key={groupName} className="mb-4">
                        <div className="mb-2 flex items-center justify-between">
                          <h4 className="font-display text-xs font-bold tracking-tight">
                            {groupName}
                          </h4>
                          <span className={`text-[10px] font-semibold ${mutedText}`}>
                            {items.length} items
                          </span>
                        </div>
                        <div
                          className={`grid gap-1.5 ${
                            gridCols === 2
                              ? 'grid-cols-2'
                              : gridCols === 4
                                ? 'grid-cols-4'
                                : 'grid-cols-3'
                          }`}
                        >
                          {items.map((photo) => {
                            const edit = editsById[photo.id]
                            return (
                              <motion.button
                                key={photo.id}
                                type="button"
                                whileTap={{ scale: 0.94 }}
                                onClick={() => {
                                  setViewerPhotoId(photo.id)
                                  setZoomed(false)
                                  setShowExif(false)
                                }}
                                className="group relative aspect-square overflow-hidden rounded-xl bg-black/10"
                              >
                                <img
                                  src={photo.url}
                                  alt={photo.title}
                                  loading="lazy"
                                  style={{
                                    filter: buildFilterCss(edit),
                                    transform: edit
                                      ? `rotate(${edit.rotate}deg) scaleX(${edit.flipX ? -1 : 1})`
                                      : undefined,
                                  }}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                {/* Badges */}
                                <div className="absolute right-1.5 top-1.5 flex items-center gap-1">
                                  {photo.isFavorite && (
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-[#FB7185] backdrop-blur-sm">
                                      <Heart className="h-3 w-3" fill="currentColor" />
                                    </span>
                                  )}
                                  {photo.isPanorama && (
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                                      <Compass className="h-3 w-3" />
                                    </span>
                                  )}
                                  {photo.isVideo && (
                                    <span className="flex items-center gap-0.5 rounded-full bg-black/60 px-1.5 py-0.5 text-[9px] font-bold text-white backdrop-blur-sm">
                                      <Play className="h-2.5 w-2.5" fill="currentColor" />
                                      {photo.duration}
                                    </span>
                                  )}
                                </div>
                              </motion.button>
                            )
                          })}
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              )}

              {activeTab === 'albums' && (
                <motion.div
                  key="tab-albums"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`text-xs font-bold ${mutedText}`}>
                      {activePhotos.length} Images & Videos
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowNewAlbumModal(true)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#E5D9FF] px-3 py-1 text-[11px] font-bold text-[#111111]"
                    >
                      <Plus className="h-3 w-3" strokeWidth={2.5} /> New collection
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {albums.map((alb) => (
                      <motion.button
                        key={alb.name}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setSelectedAlbum(alb.name)
                          setActiveTab('photos')
                        }}
                        className={`overflow-hidden rounded-2xl border border-[#111111]/10 text-left ${bgCard}`}
                      >
                        <div className="aspect-square w-full overflow-hidden bg-black/10">
                          {alb.cover ? (
                            <img
                              src={alb.cover}
                              alt={alb.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center opacity-40">
                              <ImageIcon className="h-8 w-8" />
                            </div>
                          )}
                        </div>
                        <div className="p-2.5">
                          <p className="font-display text-xs font-bold truncate">
                            {alb.name}
                          </p>
                          <p className={`text-[10px] ${mutedText}`}>
                            {alb.count} items
                          </p>
                        </div>
                      </motion.button>
                    ))}

                    <button
                      type="button"
                      onClick={() => setShowNewAlbumModal(true)}
                      className={`flex aspect-square flex-col items-center justify-center rounded-2xl border-[1.5px] border-dashed ${
                        darkMode ? 'border-white/20' : 'border-black/20'
                      }`}
                    >
                      <FolderPlus className="h-6 w-6 opacity-60" />
                      <span className="mt-1.5 text-xs font-semibold opacity-75">
                        New collection
                      </span>
                    </button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'library' && (
                <motion.div
                  key="tab-library"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setFavoritesOnly(true)
                        setActiveTab('photos')
                      }}
                      className={`flex items-center gap-2.5 rounded-2xl p-3 text-left ${bgCard} border border-[#111111]/10`}
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD6E4] text-[#E11D48]">
                        <Heart className="h-4 w-4" fill="currentColor" />
                      </div>
                      <div>
                        <p className="font-display text-xs font-bold">Favorites</p>
                        <p className={`text-[10px] ${mutedText}`}>
                          {activePhotos.filter((p) => p.isFavorite).length} items
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowTrashSheet(true)}
                      className={`flex items-center gap-2.5 rounded-2xl p-3 text-left ${bgCard} border border-[#111111]/10`}
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#111111]">
                        <Trash2 className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-xs font-bold">Trash</p>
                        <p className={`text-[10px] ${mutedText}`}>
                          {trashedPhotos.length} items
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowVaultSheet(true)}
                      className={`flex items-center gap-2.5 rounded-2xl p-3 text-left ${bgCard} border border-[#111111]/10`}
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E5D9FF] text-[#4C1D95]">
                        {vaultUnlocked ? (
                          <Unlock className="h-4 w-4" />
                        ) : (
                          <Lock className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-display text-xs font-bold">Vault</p>
                        <p className={`text-[10px] ${mutedText}`}>
                          {vaultUnlocked ? 'Unlocked' : 'PIN Locked'}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('sunset')
                        setActiveTab('photos')
                      }}
                      className={`flex items-center gap-2.5 rounded-2xl p-3 text-left ${bgCard} border border-[#111111]/10`}
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D7F9E9] text-[#065F46]">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-xs font-bold">AI Search</p>
                        <p className={`text-[10px] ${mutedText}`}>On-device CLIP</p>
                      </div>
                    </button>
                  </div>

                  {/* On-device AI Categories matching Screenshot 8.png */}
                  <div className={`rounded-2xl p-3.5 ${bgCard} border border-[#111111]/10`}>
                    <div className="flex items-center justify-between">
                      <p className="font-display text-xs font-bold">
                        Automatic AI Categories
                      </p>
                      <span className="rounded-full bg-[#D7F9E9] px-2 py-0.5 text-[10px] font-bold text-[#065F46]">
                        100% Local
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {['nature', 'architecture', 'sunset', 'camera', 'minimal'].map(
                        (tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => {
                              setSearchQuery(tag)
                              setActiveTab('photos')
                            }}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${bgSurface} hover:bg-[#FFE566] hover:text-[#111111]`}
                          >
                            {tag}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Floating Pill Bottom Navigation (Matches screenshot 2.png & 3.png) */}
          <div className="pointer-events-none absolute bottom-4 left-0 right-0 flex justify-center px-5">
            <div
              className={`pointer-events-auto flex w-full max-w-[260px] items-center justify-between rounded-full border border-[#111111]/15 p-1.5  backdrop-blur-md ${
                darkMode ? 'bg-[#22222B]/90' : 'bg-[#ECEDF2]/95'
              }`}
            >
              {(
                [
                  { id: 'photos', label: 'Photos', icon: ImageIcon },
                  { id: 'albums', label: 'Albums', icon: Layers },
                  { id: 'library', label: 'Library', icon: Grid2X2 },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-[11px] font-bold transition-colors ${
                      active
                        ? darkMode
                          ? 'bg-[#383E59] text-white'
                          : 'bg-[#D6E0FA] text-[#1E3A8A]'
                        : mutedText
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                    {active && <span>{tab.label}</span>}
                  </button>
                )
              })}
            </div>
          </div>

          {/* In-phone Toast Banner */}
          <AnimatePresence>
            {phoneBanner && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="absolute bottom-20 left-4 right-4 z-30 rounded-xl border-[1.5px] border-[#111111] bg-[#FFE566] px-3 py-2 text-center text-xs font-bold text-[#111111]"
              >
                {phoneBanner}
              </motion.div>
            )}
          </AnimatePresence>

          {/* FULL-SCREEN MEDIA VIEWER (Matches screenshot 4.png) */}
          <AnimatePresence>
            {viewerPhoto && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="absolute inset-0 z-40 flex flex-col bg-[#0B0B0E] text-white"
              >
                {/* Top Viewer Bar */}
                <div className="flex items-center justify-between px-3.5 pt-8 pb-2">
                  <button
                    type="button"
                    onClick={() => setViewerPhotoId(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md"
                    aria-label="Back to grid"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <div className="text-center">
                    <p className="text-xs font-bold">{viewerPhoto.dateGroup}</p>
                    <p className="text-[10px] text-white/70">{viewerPhoto.time}</p>
                  </div>

                  <div className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => showPhoneNote('FCast: Searching local TVs...')}
                      className="p-1"
                      title="Cast via FCast"
                    >
                      <Cast className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowExif((v) => !v)}
                      className={`rounded-full p-1 ${showExif ? 'bg-white text-black' : ''}`}
                      title="EXIF Info"
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Image Stage */}
                <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2">
                  <motion.img
                    key={viewerPhoto.id}
                    src={viewerPhoto.url}
                    alt={viewerPhoto.title}
                    animate={{ scale: zoomed ? 1.7 : 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    style={{
                      filter: buildFilterCss(editsById[viewerPhoto.id]),
                      transform: editsById[viewerPhoto.id]
                        ? `rotate(${editsById[viewerPhoto.id].rotate}deg) scaleX(${editsById[viewerPhoto.id].flipX ? -1 : 1})`
                        : undefined,
                    }}
                    className="max-h-full max-w-full rounded-xl object-contain"
                  />

                  {/* Prev / Next Arrows */}
                  {viewerIndex > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setViewerPhotoId(filteredPhotos[viewerIndex - 1].id)
                      }
                      className="absolute left-2 rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                  )}
                  {viewerIndex < filteredPhotos.length - 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setViewerPhotoId(filteredPhotos[viewerIndex + 1].id)
                      }
                      className="absolute right-2 rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}

                  {/* Zoom Button */}
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-white backdrop-blur-md"
                    title="Toggle Zoom"
                  >
                    {zoomed ? (
                      <ZoomOut className="h-4 w-4" />
                    ) : (
                      <ZoomIn className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* EXIF Info Sheet */}
                <AnimatePresence>
                  {showExif && (
                    <motion.div
                      initial={{ y: 120, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 120, opacity: 0 }}
                      className="mx-3 mb-2 rounded-2xl bg-[#1C1C22] p-3 text-xs"
                    >
                      <p className="font-display font-bold">{viewerPhoto.title}</p>
                      <p className="text-[11px] text-white/60">
                        {viewerPhoto.location} • {viewerPhoto.resolution} •{' '}
                        {viewerPhoto.size}
                      </p>
                      <div className="mt-2 grid grid-cols-4 gap-1.5 text-center text-[10px]">
                        <div className="rounded-lg bg-white/10 p-1.5">
                          <p className="text-white/50">Camera</p>
                          <p className="truncate font-bold">{viewerPhoto.camera}</p>
                        </div>
                        <div className="rounded-lg bg-white/10 p-1.5">
                          <p className="text-white/50">Aperture</p>
                          <p className="font-bold">{viewerPhoto.aperture}</p>
                        </div>
                        <div className="rounded-lg bg-white/10 p-1.5">
                          <p className="text-white/50">ISO</p>
                          <p className="font-bold">{viewerPhoto.iso}</p>
                        </div>
                        <div className="rounded-lg bg-white/10 p-1.5">
                          <p className="text-white/50">Shutter</p>
                          <p className="font-bold">{viewerPhoto.shutter}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Dark Pill Action Bar (Matches 4.png) */}
                <div className="px-6 pb-6 pt-2">
                  <div className="flex items-center justify-around rounded-full bg-white/12 py-2.5 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => showPhoneNote('Share sheet ready')}
                      title="Share"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicatePhoto(viewerPhoto)}
                      title="Duplicate"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(viewerPhoto.id)}
                      title="Favorite"
                    >
                      <Heart
                        className={`h-4 w-4 transition-transform active:scale-125 ${
                          viewerPhoto.isFavorite ? 'text-[#FB7185]' : ''
                        }`}
                        fill={viewerPhoto.isFavorite ? 'currentColor' : 'none'}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditor(viewerPhoto.id)}
                      title="Edit Photo"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveToTrash(viewerPhoto.id)}
                      title="Move to Trash"
                    >
                      <Trash2 className="h-4 w-4 text-rose-400" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MINI PHOTO EDITOR MODAL */}
          <AnimatePresence>
            {editingPhotoId && viewerPhoto && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute inset-0 z-50 flex flex-col bg-[#111115] text-white"
              >
                <div className="flex items-center justify-between px-4 pt-8 pb-3">
                  <button
                    type="button"
                    onClick={() => setEditingPhotoId(null)}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <span className="font-display text-xs font-bold">Photo Editor</span>
                  <button
                    type="button"
                    onClick={saveEditor}
                    className="inline-flex items-center gap-1 rounded-full bg-[#FFE566] px-3 py-1 text-xs font-bold text-[#111111]"
                  >
                    <Check className="h-3.5 w-3.5" /> Save
                  </button>
                </div>

                <div className="flex flex-1 items-center justify-center overflow-hidden p-4">
                  <img
                    src={viewerPhoto.url}
                    alt="Editing preview"
                    style={{
                      filter: buildFilterCss(draftEdit),
                      transform: `rotate(${draftEdit.rotate}deg) scaleX(${draftEdit.flipX ? -1 : 1})`,
                    }}
                    className="max-h-full max-w-full rounded-xl object-contain transition-all duration-150"
                  />
                </div>

                <div className="space-y-3 rounded-t-3xl bg-[#1B1B22] p-4 pb-6">
                  {/* Presets */}
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {(Object.keys(PRESET_VALUES) as FilterPreset[]).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() =>
                          setDraftEdit((d) => ({
                            ...d,
                            preset,
                            ...PRESET_VALUES[preset],
                          }))
                        }
                        className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${
                          draftEdit.preset === preset
                            ? 'bg-[#FFE566] text-[#111111]'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  {/* Sliders */}
                  <div className="space-y-2 text-[11px]">
                    <label className="flex items-center justify-between gap-3">
                      <span className="w-16 text-white/70">Brightness</span>
                      <input
                        type="range"
                        min={60}
                        max={140}
                        value={draftEdit.brightness}
                        onChange={(e) =>
                          setDraftEdit((d) => ({
                            ...d,
                            brightness: Number(e.target.value),
                          }))
                        }
                        className="flex-1 accent-[#FFE566]"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-3">
                      <span className="w-16 text-white/70">Contrast</span>
                      <input
                        type="range"
                        min={60}
                        max={150}
                        value={draftEdit.contrast}
                        onChange={(e) =>
                          setDraftEdit((d) => ({
                            ...d,
                            contrast: Number(e.target.value),
                          }))
                        }
                        className="flex-1 accent-[#FFE566]"
                      />
                    </label>
                  </div>

                  {/* Rotate / Flip / Reset */}
                  <div className="flex items-center justify-around pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setDraftEdit((d) => ({ ...d, rotate: (d.rotate + 90) % 360 }))
                      }
                      className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold"
                    >
                      <RotateCw className="h-3.5 w-3.5" /> Rotate
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraftEdit((d) => ({ ...d, flipX: !d.flipX }))
                      }
                      className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold"
                    >
                      <FlipHorizontal className="h-3.5 w-3.5" /> Flip
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftEdit(DEFAULT_EDIT)}
                      className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SETTINGS SHEET */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-end bg-black/40 backdrop-blur-[2px]"
                onClick={() => setShowSettings(false)}
              >
                <motion.div
                  initial={{ y: 260 }}
                  animate={{ y: 0 }}
                  exit={{ y: 260 }}
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full rounded-t-3xl p-5 ${bgCard}`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-display text-sm font-bold">
                      Galaxy Settings
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowSettings(false)}
                      className="rounded-full p-1 opacity-60 hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setDarkMode((d) => !d)}
                      className={`flex w-full items-center justify-between rounded-2xl p-3 ${bgSurface}`}
                    >
                      <span className="flex items-center gap-2 font-bold">
                        {darkMode ? (
                          <Moon className="h-4 w-4" />
                        ) : (
                          <Sun className="h-4 w-4" />
                        )}
                        Theme Mode
                      </span>
                      <span className="rounded-full bg-[#FFE566] px-2.5 py-0.5 text-[11px] font-bold text-[#111111]">
                        {darkMode ? 'Dark' : 'Light'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setGridCols((c) => (c === 3 ? 4 : c === 4 ? 2 : 3))
                      }
                      className={`flex w-full items-center justify-between rounded-2xl p-3 ${bgSurface}`}
                    >
                      <span className="flex items-center gap-2 font-bold">
                        <SlidersHorizontal className="h-4 w-4" />
                        Timeline Columns
                      </span>
                      <span className="font-bold">{gridCols} Columns</span>
                    </button>

                    <div className={`rounded-2xl p-3 ${bgSurface}`}>
                      <p className="font-bold">Galaxy for Android</p>
                      <p className={`text-[11px] ${mutedText}`}>
                        Version {latest.version} • Apache-2.0 Open Source
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* TRASH SHEET */}
          <AnimatePresence>
            {showTrashSheet && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-end bg-black/40"
                onClick={() => setShowTrashSheet(false)}
              >
                <motion.div
                  initial={{ y: 260 }}
                  animate={{ y: 0 }}
                  exit={{ y: 260 }}
                  onClick={(e) => e.stopPropagation()}
                  className={`max-h-[70%] w-full overflow-y-auto rounded-t-3xl p-5 ${bgCard}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="font-display text-sm font-bold">
                      Trash ({trashedPhotos.length})
                    </h4>
                    <button type="button" onClick={() => setShowTrashSheet(false)}>
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {trashedPhotos.length === 0 ? (
                    <p className={`py-6 text-center text-xs ${mutedText}`}>
                      Trash is empty. Delete any photo in the viewer to test restore.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {trashedPhotos.map((tp) => (
                        <div
                          key={tp.id}
                          className={`flex items-center justify-between rounded-xl p-2 ${bgSurface}`}
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={tp.url}
                              alt={tp.title}
                              className="h-10 w-10 rounded-lg object-cover"
                            />
                            <span className="text-xs font-bold">{tp.title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setTrashedIds((prev) => prev.filter((i) => i !== tp.id))
                            }
                            className="rounded-full bg-[#D7F9E9] px-2.5 py-1 text-[11px] font-bold text-[#065F46]"
                          >
                            Restore
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* VAULT SHEET */}
          <AnimatePresence>
            {showVaultSheet && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-end bg-black/40"
                onClick={() => setShowVaultSheet(false)}
              >
                <motion.div
                  initial={{ y: 260 }}
                  animate={{ y: 0 }}
                  exit={{ y: 260 }}
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full rounded-t-3xl p-5 ${bgCard}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="font-display text-sm font-bold">
                      Encrypted Vault
                    </h4>
                    <button type="button" onClick={() => setShowVaultSheet(false)}>
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {!vaultUnlocked ? (
                    <div className="space-y-3 text-center">
                      <p className={`text-xs ${mutedText}`}>
                        Enter demo PIN <strong className="text-current">1234</strong> to
                        unlock private media
                      </p>
                      <input
                        type="password"
                        maxLength={4}
                        value={vaultPin}
                        onChange={(e) => {
                          const v = e.target.value
                          setVaultPin(v)
                          if (v === '1234') {
                            setVaultUnlocked(true)
                            setVaultPin('')
                          }
                        }}
                        placeholder="••••"
                        className={`w-32 rounded-xl border-[1.5px] border-[#111111]/20 px-3 py-2 text-center font-display text-lg tracking-widest outline-none ${bgSurface}`}
                      />
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-500">
                          Vault Unlocked
                        </span>
                        <button
                          type="button"
                          onClick={() => setVaultUnlocked(false)}
                          className="rounded-full bg-[#FFD6E4] px-2.5 py-1 text-[11px] font-bold text-[#111111]"
                        >
                          Lock Vault
                        </button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {activePhotos.slice(0, 3).map((p) => (
                          <img
                            key={p.id}
                            src={p.url}
                            alt={p.title}
                            className="aspect-square rounded-xl object-cover"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NEW ALBUM MODAL */}
          <AnimatePresence>
            {showNewAlbumModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 p-5"
                onClick={() => setShowNewAlbumModal(false)}
              >
                <form
                  onSubmit={handleCreateAlbum}
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full rounded-2xl p-4 ${bgCard}`}
                >
                  <h4 className="font-display text-sm font-bold">New collection</h4>
                  <input
                    type="text"
                    value={newAlbumName}
                    onChange={(e) => setNewAlbumName(e.target.value)}
                    placeholder="e.g. Weekend Trip"
                    autoFocus
                    className={`mt-2.5 w-full rounded-xl px-3 py-2 text-xs outline-none ${bgSurface}`}
                  />
                  <div className="mt-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNewAlbumModal(false)}
                      className="rounded-full px-3 py-1 text-xs font-bold opacity-70"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-[#FFE566] px-4 py-1 text-xs font-bold text-[#111111]"
                    >
                      Create
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Home Gesture Bar */}
          <div className="pointer-events-none absolute bottom-1.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-current opacity-30" />
        </div>
      </motion.div>

      </div>

      {/* Download CTA right below the Virtual Phone */}
      <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
        <a
          href={latest.downloadUrl}
          target={latest.hasApk ? undefined : '_blank'}
          rel={latest.hasApk ? undefined : 'noreferrer'}
          onClick={() => notifyDownload(latest)}
          className="sage-press inline-flex items-center gap-2.5 rounded-full bg-[#3F5036] px-7 py-3.5 text-sm font-medium text-[#F1F3E2] hover:bg-[#314029] sm:text-base"
        >
          <Download className="h-4 w-4" strokeWidth={1.6} />
          <span>
            {latest.hasApk
              ? `Download Full Android App (${latest.version})`
              : 'APK Coming Soon on GitHub'}
          </span>
        </a>
        <p className="text-xs text-[#5F6D56]">
          {latest.hasApk
            ? `Android 11+ • Direct APK (${latest.fileSizeMB}) • Zero Ads`
            : 'Android 11+ • Open-Source Apache-2.0 • Zero Ads'}
        </p>
      </div>
    </section>
  )
}
