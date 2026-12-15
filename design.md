---
version: "1.0"
name: "Galaxy — Retro Pixel-Art Desktop OS"
description: "A warm sunset pixel-cloud sky desktop experience with classic OS window chrome, pixel-perfect icons, and tactile retro polish. Derived from reference Image 1 with user's custom character (Images 2 & 3)."
colors:
  # Sky & Background — warm peach-coral sunset gradient with pixel clouds
  sky-top: "#FF6B4A"        # Deep coral sunset top
  sky-mid: "#FF9F6B"        # Warm peach mid
  sky-bottom: "#FFD8A8"     # Soft peach bottom
  cloud-light: "#FFF8E7"    # Pixel cloud highlight
  cloud-mid: "#FFE8CC"      # Pixel cloud mid-tone
  cloud-dark: "#F5D0A0"     # Pixel cloud shadow
  cloud-outline: "#E8B888"  # Pixel cloud outline

  # OS Window Chrome — classic 90s desktop
  chrome-bg: "#C0C0C0"      # Classic Windows 95 gray
  chrome-border-light: "#FFFFFF"  # Top/left highlight
  chrome-border-dark: "#808080"   # Bottom/right shadow
  chrome-border-inner: "#DFDFDF"  # Inner bevel
  titlebar-active: "#000080"      # Active title bar (navy)
  titlebar-inactive: "#808080"    # Inactive title bar
  titlebar-text: "#FFFFFF"        # Title bar text
  menubar-bg: "#C0C0C0"           # Menu bar background
  menubar-hover: "#000080"        # Menu hover (navy)
  menubar-text: "#000000"         # Menu text
  menubar-text-hover: "#FFFFFF"   # Menu text on hover

  # Desktop Icons
  icon-bg: "rgba(192,192,192,0.15)"      # Subtle icon background
  icon-bg-hover: "rgba(0,0,128,0.2)"     # Icon hover
  icon-border: "#808080"                  # Icon selection border
  icon-text: "#000000"                    # Icon label text
  icon-text-shadow: "#FFFFFF"             # Icon label shadow (for readability)

  # Dialogue / Notification Widget
  dialog-bg: "#C0C0C0"
  dialog-border-light: "#FFFFFF"
  dialog-border-dark: "#808080"
  dialog-titlebar: "#000080"
  dialog-text: "#000000"
  dialog-btn-bg: "#C0C0C0"
  dialog-btn-border-light: "#FFFFFF"
  dialog-btn-border-dark: "#808080"
  dialog-btn-hover: "#DFDFDF"

  # Character (bottom-right anchor)
  char-anchor-bg: "rgba(0,0,0,0.3)"       # Subtle shadow under character

  # Galaxy Brand Accents (preserved from existing)
  galaxy-red: "#D8202A"
  galaxy-ink: "#1B150D"
  galaxy-parchment: "#F1EADC"
  galaxy-white: "#FFFFFF"

  # Status Pills (top menu bar right)
  status-online: "#22C55E"      # Green
  status-busy: "#F59E0B"        # Amber
  status-offline: "#6B7280"     # Gray

typography:
  # Pixel/bitmap fonts for OS chrome
  pixel-display:
    fontFamily: "'Press Start 2P', 'VT323', 'Courier New', monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0px"
    imageRendering: "pixelated"

  pixel-ui:
    fontFamily: "'VT323', 'Press Start 2P', 'Courier New', monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "0px"
    imageRendering: "pixelated"

  pixel-small:
    fontFamily: "'VT323', 'Courier New', monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "14px"
    letterSpacing: "0px"
    imageRendering: "pixelated"

  # Galaxy brand fonts (preserved for content)
  galaxy-display:
    fontFamily: "'Anton', Impact, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 400
    lineHeight: "77px"
    letterSpacing: "0.64px"

  galaxy-headline:
    fontFamily: "'Anton', Impact, system-ui, sans-serif"
    fontSize: "38px"
    fontWeight: 400
    lineHeight: "46px"
    letterSpacing: "0.38px"

  galaxy-body:
    fontFamily: "'Zen Kaku Gothic New', system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "25.5px"
    letterSpacing: "0px"

  galaxy-label:
    fontFamily: "'Anton', Impact, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "22px"
    letterSpacing: "0.17px"

  galaxy-mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "0.04em"

rounded:
  none: "0px"
  pixel: "2px"      # Tiny bevel for window corners
  dialog: "4px"     # Dialog corners

spacing:
  px: "1px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  desktop-gutter: "16px"    # Icon grid gutter
  icon-size: "64px"         # Desktop icon size (64x64)
  icon-label-height: "32px" # Space for icon label
  titlebar-height: "28px"
  menubar-height: "24px"
  statusbar-height: "22px"
  window-border: "2px"

elevation:
  # Classic 3D bevel — no blur shadows
  window-raised:
    borderTop: "2px solid #FFFFFF"
    borderLeft: "2px solid #FFFFFF"
    borderRight: "2px solid #808080"
    borderBottom: "2px solid #808080"
  window-inset:
    borderTop: "1px solid #808080"
    borderLeft: "1px solid #808080"
    borderRight: "1px solid #FFFFFF"
    borderBottom: "1px solid #FFFFFF"
  button-raised:
    borderTop: "1px solid #FFFFFF"
    borderLeft: "1px solid #FFFFFF"
    borderRight: "1px solid #808080"
    borderBottom: "1px solid #808080"
  button-pressed:
    borderTop: "1px solid #808080"
    borderLeft: "1px solid #808080"
    borderRight: "1px solid #FFFFFF"
    borderBottom: "1px solid #FFFFFF"

components:
  # ===== OS WINDOW CHROME =====
  window:
    background: "{colors.chrome-bg}"
    border: "2px solid"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"
    borderRadius: "{rounded.pixel}"
    minWidth: "320px"
    minHeight: "200px"

  titlebar:
    height: "{spacing.titlebar-height}"
    background: "{colors.titlebar-active}"
    color: "{colors.titlebar-text}"
    font: "{typography.pixel-ui}"
    padding: "0 {spacing.md}"
    display: "flex"
    alignItems: "center"
    justifyContent: "space-between"
    userSelect: "none"

  titlebar-inactive:
    background: "{colors.titlebar-inactive}"

  titlebar-icon:
    width: "16px"
    height: "16px"
    marginRight: "{spacing.xs}"
    imageRendering: "pixelated"

  window-controls:
    display: "flex"
    gap: "{spacing.xs}"
    marginLeft: "{spacing.sm}"

  window-btn:
    width: "18px"
    height: "18px"
    background: "{colors.chrome-bg}"
    border: "1px solid"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"
    display: "flex"
    alignItems: "center"
    justifyContent: "center"
    cursor: "pointer"
    fontSize: "10px"
    lineHeight: "1"

  window-btn:hover:
    background: "{colors.chrome-border-inner}"

  window-btn:active:
    borderColorLight: "{colors.chrome-border-dark}"
    borderColorDark: "{colors.chrome-border-light}"

  window-close:hover:
    background: "#FF0000"
    color: "#FFFFFF"

  # ===== MENU BAR =====
  menubar:
    height: "{spacing.menubar-height}"
    background: "{colors.menubar-bg}"
    borderBottom: "1px solid"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"
    display: "flex"
    alignItems: "center"
    padding: "0 {spacing.sm}"
    gap: "{spacing.xs}"
    font: "{typography.pixel-ui}"

  menu-item:
    padding: "{spacing.xs} {spacing.sm}"
    cursor: "pointer"
    whiteSpace: "nowrap"
    border: "1px solid transparent"

  menu-item:hover:
    background: "{colors.menubar-hover}"
    color: "{colors.menubar-text-hover}"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"

  menu-dropdown:
    position: "absolute"
    top: "100%"
    left: "0"
    background: "{colors.chrome-bg}"
    border: "2px solid"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"
    minWidth: "160px"
    zIndex: 1000
    boxShadow: "4px 4px 0 #808080"

  menu-dropdown-item:
    padding: "{spacing.xs} {spacing.md}"
    whiteSpace: "nowrap"
    cursor: "pointer"
    borderBottom: "1px solid {colors.chrome-border-inner}"

  menu-dropdown-item:hover:
    background: "{colors.menubar-hover}"
    color: "{colors.menubar-text-hover}"

  menu-separator:
    height: "1px"
    background: "{colors.chrome-border-inner}"
    margin: "{spacing.xs} 0"

  # ===== DESKTOP ICONS =====
  desktop-icon:
    width: "{spacing.icon-size}"
    height: "calc({spacing.icon-size} + {spacing.icon-label-height})"
    display: "flex"
    flexDirection: "column"
    alignItems: "center"
    cursor: "pointer"
    userSelect: "none"
    padding: "{spacing.xs}"
    border: "1px solid transparent"
    borderRadius: "{rounded.none}"

  desktop-icon-image:
    width: "{spacing.icon-size}"
    height: "{spacing.icon-size}"
    imageRendering: "pixelated"
    objectFit: "contain"

  desktop-icon-label:
    marginTop: "{spacing.xs}"
    font: "{typography.pixel-small}"
    color: "{colors.icon-text}"
    textShadow: "1px 1px 0 {colors.icon-text-shadow}"
    textAlign: "center"
    maxWidth: "80px"
    wordWrap: "break-word"
    whiteSpace: "nowrap"
    overflow: "hidden"
    textOverflow: "ellipsis"

  desktop-icon:hover:
    background: "{colors.icon-bg-hover}"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"

  desktop-icon.selected:
    background: "rgba(0,0,128,0.3)"
    border: "1px dotted {colors.icon-border}"

  # ===== STATUS BAR (top-right) =====
  statusbar:
    height: "{spacing.statusbar-height}"
    background: "{colors.menubar-bg}"
    borderTop: "1px solid"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"
    display: "flex"
    alignItems: "center"
    justifyContent: "flex-end"
    padding: "0 {spacing.md}"
    gap: "{spacing.md}"
    font: "{typography.pixel-small}"

  status-pill:
    display: "flex"
    alignItems: "center"
    gap: "{spacing.xs}"
    padding: "{spacing.xs} {spacing.sm}"
    background: "{colors.chrome-bg}"
    border: "1px solid"
    borderColorLight: "{colors.chrome-border-dark}"
    borderColorDark: "{colors.chrome-border-light}"
    borderRadius: "{rounded.none}"

  status-pill-dot:
    width: "8px"
    height: "8px"
    borderRadius: "50%"

  status-clock:
    fontFamily: "'VT323', monospace"
    fontSize: "13px"
    fontVariantNumeric: "tabular-nums"

  # ===== DIALOGUE / NOTIFICATION WIDGET =====
  dialog:
    background: "{colors.dialog-bg}"
    border: "2px solid"
    borderColorLight: "{colors.dialog-border-light}"
    borderColorDark: "{colors.dialog-border-dark}"
    borderRadius: "{rounded.dialog}"
    minWidth: "280px"
    maxWidth: "400px"
    boxShadow: "4px 4px 0 #808080"

  dialog-titlebar:
    height: "24px"
    background: "{colors.dialog-titlebar}"
    color: "{colors.titlebar-text}"
    font: "{typography.pixel-ui}"
    padding: "0 {spacing.sm}"
    display: "flex"
    alignItems: "center"
    justifyContent: "space-between"
    borderRadius: "{rounded.dialog} {rounded.dialog} 0 0"

  dialog-close:
    width: "16px"
    height: "16px"
    background: "transparent"
    border: "1px solid transparent"
    color: "{colors.titlebar-text}"
    cursor: "pointer"
    display: "flex"
    alignItems: "center"
    justifyContent: "center"
    fontSize: "12px"
    lineHeight: "1"

  dialog-close:hover:
    background: "#FF0000"
    borderColorLight: "#FF0000"
    borderColorDark: "#8B0000"

  dialog-content:
    padding: "{spacing.md}"
    font: "{typography.pixel-ui}"
    color: "{colors.dialog-text}"
    lineHeight: "1.5"

  dialog-buttons:
    display: "flex"
    justifyContent: "flex-end"
    gap: "{spacing.sm}"
    padding: "{spacing.md}"
    borderTop: "1px solid {colors.chrome-border-inner}"

  dialog-btn:
    padding: "{spacing.xs} {spacing.lg}"
    font: "{typography.pixel-ui}"
    background: "{colors.dialog-btn-bg}"
    color: "{colors.dialog-text}"
    border: "1px solid"
    borderColorLight: "{colors.dialog-btn-border-light}"
    borderColorDark: "{colors.dialog-btn-border-dark}"
    cursor: "pointer"

  dialog-btn:hover:
    background: "{colors.dialog-btn-hover}"

  dialog-btn:active:
    borderColorLight: "{colors.dialog-btn-border-dark}"
    borderColorDark: "{colors.dialog-btn-border-light}"

  dialog-btn.primary:
    background: "{colors.titlebar-active}"
    color: "{colors.titlebar-text}"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"

  # ===== CHARACTER ANCHOR (bottom-right) =====
  character-anchor:
    position: "fixed"
    bottom: "{spacing.xl}"
    right: "{spacing.xl}"
    zIndex: 50
    pointerEvents: "none"

  character-sprite:
    imageRendering: "pixelated"
    filter: "drop-shadow(4px 4px 0 rgba(0,0,0,0.3))"
    maxWidth: "200px"
    maxHeight: "200px"

  character-avatar-topbar:
    width: "28px"
    height: "28px"
    imageRendering: "pixelated"
    borderRadius: "2px"
    border: "1px solid {colors.chrome-border-dark}"

  # ===== SKY BACKGROUND =====
  sky-background:
    position: "fixed"
    inset: "0"
    zIndex: 0
    background: "linear-gradient(180deg, {colors.sky-top} 0%, {colors.sky-mid} 50%, {colors.sky-bottom} 100%)"
    overflow: "hidden"

  pixel-cloud:
    position: "absolute"
    imageRendering: "pixelated"
    pointerEvents: "none"
    animation: "cloud-drift 60s linear infinite"

  # Cloud layers for parallax
  cloud-layer-1:
    opacity: "0.9"
    animationDuration: "80s"
    zIndex: 1

  cloud-layer-2:
    opacity: "0.7"
    animationDuration: "120s"
    zIndex: 2

  cloud-layer-3:
    opacity: "0.5"
    animationDuration: "160s"
    zIndex: 3

  # ===== CONTENT WINDOWS (for sections) =====
  content-window:
    background: "{colors.chrome-bg}"
    border: "2px solid"
    borderColorLight: "{colors.chrome-border-light}"
    borderColorDark: "{colors.chrome-border-dark}"
    borderRadius: "{rounded.pixel}"
    boxShadow: "4px 4px 0 #808080"
    overflow: "hidden"

  content-window-body:
    padding: "{spacing.lg}"
    background: "{colors.galaxy-parchment}"
    color: "{colors.galaxy-ink}"
    font: "{typography.galaxy-body}"

  content-window-body h1:
    font: "{typography.galaxy-display}"

  content-window-body h2:
    font: "{typography.galaxy-headline}"

  content-window-body h3:
    font: "{typography.galaxy-headline}"
    fontSize: "28px"
    lineHeight: "34px"

  content-window-body .retro-btn-primary:
    background: "{colors.galaxy-red}"
    color: "{colors.galaxy-white}"
    border: "2px solid {colors.galaxy-ink}"
    font: "{typography.galaxy-label}"
    borderRadius: "{rounded.none}"
    boxShadow: "none"
    padding: "12px 24px"

  content-window-body .retro-btn-secondary:
    background: "transparent"
    color: "{colors.galaxy-ink}"
    border: "2px solid {colors.galaxy-ink}"
    font: "{typography.galaxy-label}"
    borderRadius: "{rounded.none}"
    boxShadow: "none"
    padding: "12px 24px"

  content-window-body .retro-btn-amber:
    background: "{colors.chrome-bg}"
    color: "{colors.galaxy-ink}"
    border: "2px solid {colors.galaxy-ink}"
    font: "{typography.galaxy-label}"
    borderRadius: "{rounded.none}"
    boxShadow: "none"
    padding: "12px 24px"

  # ===== VIRTUAL PHONE FRAME =====
  phone-frame:
    border: "4px solid #1B150D"
    borderRadius: "32px"
    background: "#1B150D"
    padding: "4px"
    boxShadow: "8px 8px 0 rgba(0,0,0,0.3)"

  phone-screen:
    borderRadius: "28px"
    border: "2px solid #111111"
    overflow: "hidden"

animations:
  cloud-drift:
    keyframes: |
      0% { transform: translateX(-10%); }
      100% { transform: translateX(110%); }

  window-open:
    keyframes: |
      0% { opacity: 0; transform: scale(0.9) translateY(20px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    duration: "200ms"
    easing: "cubic-bezier(0.16, 1, 0.3, 1)"

  icon-bounce:
    keyframes: |
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    duration: "600ms"
    easing: "ease-in-out"

  pixel-pulse:
    keyframes: |
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    duration: "1000ms"
    easing: "ease-in-out"

  reduced-motion:
    cloud-drift: "none"
    window-open: "0ms"
    icon-bounce: "none"
    pixel-pulse: "none"

dos:
  - Use `image-rendering: pixelated` (or `crisp-edges`) on ALL pixel art images, sprites, and pixel-font text
  - Preserve Galaxy brand colors (red #D8202A, ink #1B150D, parchment #F1EADC) for content windows and CTAs
  - Keep all existing functionality: APK fetching from ikykalok/Galaxy-App, 320-post blog engine, SEO/GEO, routing
  - Character must match user's actual appearance: messy black hair, olive-green hoodie, orange tee, backpack straps
  - Zero reference text: no "Shreyas Raj", "Codex", "Komi Store", or sunglasses character anywhere
  - Respect `prefers-reduced-motion` — disable cloud drift, window animations, icon bounce
  - GPU-accelerated animations (transform/opacity only), target 60fps
  - Case-sensitive imports for Vercel (Linux FS)
  - Mobile: collapse desktop icons into scrollable drawer, stack windows full-screen
  - Tablet: 2-column icon grid, windows with max-width
  - All existing routes preserved: /, /blog, /blog/[slug], /releases, /privacy, /terms, /404

donts:
  - Don't use soft shadows, blur, gradients on OS chrome (only hard 1-2px bevels)
  - Don't use rounded corners on windows/buttons (only 2px pixel bevel)
  - Don't use modern UI patterns (toasts, drawers, modals) — use OS dialogs instead
  - Don't mix anti-aliased fonts in OS chrome — only pixel/bitmap fonts
  - Don't use emoji in OS chrome — use pixel art icons
  - Don't break existing APK release fetching or blog engine
  - Don't change Galaxy branding or UPI ID (7014180967@fam)
  - Don't use CSS variables that don't exist in design.md tokens

icons:
  # Pixel art icons needed (64x64 for desktop, 16x16 for titlebar, 32x32 for toolbar)
  - galaxy-app: "Galaxy app icon (logo) — pixel art version"
  - blog: "Notebook/paper icon — pixel art"
  - releases: "Package/box icon — pixel art"
  - privacy: "Shield/lock icon — pixel art"
  - terms: "Document icon — pixel art"
  - github: "GitHub logo — pixel art"
  - download: "Down arrow/floppy — pixel art"
  - settings: "Gear/cog — pixel art"
  - search: "Magnifying glass — pixel art"
  - folder: "Folder — pixel art"
  - trash: "Trash can — pixel art"
  - vault: "Safe/lock — pixel art"
  - ai-search: "Sparkles/chip — pixel art"
  - close: "X — pixel art"
  - minimize: "Line — pixel art"
  - maximize: "Square — pixel art"
  - menu-items: "Various 16x16 pixel icons for menu bar"