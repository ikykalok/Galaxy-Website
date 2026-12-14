const REFRACTION_SVG_ID = 'lg-navbar-refraction-filter'

function ensureRefractionSvg() {
  if (typeof document === 'undefined') return
  if (document.getElementById(REFRACTION_SVG_ID)) return

  const svgNS = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(svgNS, 'svg')
  svg.setAttribute('id', REFRACTION_SVG_ID)
  svg.setAttribute('aria-hidden', 'true')
  svg.style.position = 'fixed'
  svg.style.width = '0'
  svg.style.height = '0'
  svg.style.pointerEvents = 'none'
  svg.style.opacity = '0'

  const defs = document.createElementNS(svgNS, 'defs')
  const filter = document.createElementNS(svgNS, 'filter')
  filter.setAttribute('id', 'lg-refract')
  filter.setAttribute('x', '-10%')
  filter.setAttribute('y', '-10%')
  filter.setAttribute('width', '120%')
  filter.setAttribute('height', '120%')

  const turbulence = document.createElementNS(svgNS, 'feTurbulence')
  turbulence.setAttribute('type', 'fractalNoise')
  turbulence.setAttribute('baseFrequency', '0.015 0.015')
  turbulence.setAttribute('numOctaves', '2')
  turbulence.setAttribute('seed', '7')
  turbulence.setAttribute('result', 'noise')

  const blur = document.createElementNS(svgNS, 'feGaussianBlur')
  blur.setAttribute('in', 'noise')
  blur.setAttribute('stdDeviation', '3')
  blur.setAttribute('result', 'softNoise')

  const displace = document.createElementNS(svgNS, 'feDisplacementMap')
  displace.setAttribute('in', 'SourceGraphic')
  displace.setAttribute('in2', 'softNoise')
  displace.setAttribute('scale', '4')
  displace.setAttribute('xChannelSelector', 'R')
  displace.setAttribute('yChannelSelector', 'G')

  filter.appendChild(turbulence)
  filter.appendChild(blur)
  filter.appendChild(displace)
  defs.appendChild(filter)
  svg.appendChild(defs)
  document.body.appendChild(svg)
}

const TEMPLATE_STYLE = `
  :host {
    display: inline-flex;
    align-items: center;
    position: relative;
    border-radius: 9999px;
    padding: 4px;
    background: var(--lg-tint, rgba(255, 255, 255, 0.64));
    backdrop-filter: blur(24px) saturate(165%);
    -webkit-backdrop-filter: blur(24px) saturate(165%);
    border: 1px solid var(--lg-border, rgba(255, 255, 255, 0.82));
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.92),
      0 8px 24px -6px rgba(37, 99, 235, 0.1),
      0 2px 8px -2px rgba(15, 23, 42, 0.04);
    isolation: isolate;
  }

  @supports not (backdrop-filter: blur(1px)) {
    :host {
      background: var(--lg-fallback, rgba(255, 255, 255, 0.9));
    }
  }

  .lg-track {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }

  .lg-indicator {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    border-radius: 9999px;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.96) 0%,
      rgba(224, 242, 254, 0.88) 100%
    );
    border: 1px solid rgba(255, 255, 255, 0.96);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 1),
      0 4px 12px -2px rgba(37, 99, 235, 0.16);
    pointer-events: none;
    z-index: 0;
    opacity: 0;
    transition:
      transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
      width 320ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 180ms ease;
  }

  @media (prefers-reduced-motion: reduce) {
    .lg-indicator {
      transition: none;
    }
  }

  ::slotted(a) {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 7px 14px;
    border-radius: 9999px;
    font-family: var(--font-sans, 'Inter', system-ui, sans-serif);
    font-size: 0.78rem;
    font-weight: 600;
    color: #334155;
    text-decoration: none;
    white-space: nowrap;
    transition: color 160ms ease;
    cursor: pointer;
  }

  ::slotted(a:hover) {
    color: #0f172a;
  }

  ::slotted(a[aria-current="page"]) {
    color: #2563eb;
    font-weight: 700;
  }
`

class LgNavbarElement extends HTMLElement {
  private indicator: HTMLSpanElement | null = null
  private track: HTMLDivElement | null = null
  private currentIndex = 0
  private resizeObserver: ResizeObserver | null = null

  static get observedAttributes() {
    return ['tone']
  }

  get tone(): 'light' {
    return 'light'
  }

  set tone(_val: 'light') {
    this.setAttribute('tone', 'light')
  }

  connectedCallback() {
    ensureRefractionSvg()

    if (!this.shadowRoot) {
      const shadow = this.attachShadow({ mode: 'open' })
      const style = document.createElement('style')
      style.textContent = TEMPLATE_STYLE

      const track = document.createElement('div')
      track.className = 'lg-track'

      const indicator = document.createElement('span')
      indicator.className = 'lg-indicator'
      indicator.setAttribute('aria-hidden', 'true')

      const slot = document.createElement('slot')
      track.appendChild(indicator)
      track.appendChild(slot)
      shadow.appendChild(style)
      shadow.appendChild(track)

      this.track = track
      this.indicator = indicator

      slot.addEventListener('slotchange', () => {
        this.bindLinkListeners()
        this.refresh()
      })
    }

    this.bindLinkListeners()
    this.refresh()

    if (typeof ResizeObserver !== 'undefined' && !this.resizeObserver) {
      this.resizeObserver = new ResizeObserver(() => this.refresh())
      this.resizeObserver.observe(this)
    }
  }

  disconnectedCallback() {
    this.resizeObserver?.disconnect()
    this.resizeObserver = null
  }

  private getLinks(): HTMLAnchorElement[] {
    return Array.from(this.querySelectorAll('a'))
  }

  private bindLinkListeners() {
    const links = this.getLinks()
    links.forEach((link, idx) => {
      link.onpointerenter = () => this.moveIndicatorTo(idx)
      link.onfocus = () => this.moveIndicatorTo(idx)
    })
    if (this.track) {
      this.track.onpointerleave = () => this.moveIndicatorTo(this.currentIndex)
    }
  }

  private moveIndicatorTo(index: number) {
    const links = this.getLinks()
    const target = links[index]
    if (!target || !this.indicator || !this.track) return

    const trackRect = this.track.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    if (targetRect.width === 0) return

    const left = targetRect.left - trackRect.left
    this.indicator.style.opacity = '1'
    this.indicator.style.width = `${targetRect.width}px`
    this.indicator.style.transform = `translate3d(${left}px, 0, 0)`
  }

  setCurrent(index: number) {
    const links = this.getLinks()
    if (index < 0 || index >= links.length) return
    this.currentIndex = index
    links.forEach((link, i) => {
      if (i === index) {
        link.setAttribute('aria-current', 'page')
      } else {
        link.removeAttribute('aria-current')
      }
    })
    this.moveIndicatorTo(index)
  }

  refresh() {
    requestAnimationFrame(() => {
      this.moveIndicatorTo(this.currentIndex)
    })
  }
}

export function registerLgNavbar() {
  if (typeof window !== 'undefined' && !customElements.get('lg-navbar')) {
    customElements.define('lg-navbar', LgNavbarElement)
  }
}
