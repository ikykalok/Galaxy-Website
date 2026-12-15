import React from 'react'

interface CloudSpec {
  id: string
  top: string
  left: string
  scale: number
  layer: 1 | 2 | 3
  variant: 'wide' | 'medium' | 'small'
}

const CLOUDS: CloudSpec[] = [
  { id: 'c1', top: '4%', left: '6%', scale: 1.15, layer: 1, variant: 'wide' },
  { id: 'c2', top: '9%', left: '58%', scale: 0.95, layer: 2, variant: 'medium' },
  { id: 'c3', top: '14%', left: '84%', scale: 0.8, layer: 3, variant: 'small' },
  { id: 'c4', top: '26%', left: '18%', scale: 0.85, layer: 2, variant: 'small' },
  { id: 'c5', top: '32%', left: '72%', scale: 1.1, layer: 1, variant: 'wide' },
  { id: 'c6', top: '48%', left: '4%', scale: 1.0, layer: 3, variant: 'medium' },
  { id: 'c7', top: '58%', left: '46%', scale: 0.9, layer: 2, variant: 'medium' },
  { id: 'c8', top: '72%', left: '14%', scale: 1.2, layer: 1, variant: 'wide' },
  { id: 'c9', top: '78%', left: '78%', scale: 0.85, layer: 3, variant: 'small' },
]

function PixelCloudSprite({ variant }: { variant: CloudSpec['variant'] }) {
  if (variant === 'wide') {
    return (
      <svg
        width="180"
        height="72"
        viewBox="0 0 45 18"
        shapeRendering="crispEdges"
        className="pixelated select-none"
        aria-hidden="true"
      >
        {/* Highlight cream top */}
        <rect x="14" y="2" width="10" height="2" fill="#FFF7E8" />
        <rect x="11" y="4" width="16" height="2" fill="#FFF7E8" />
        <rect x="28" y="5" width="7" height="2" fill="#FFF7E8" />
        <rect x="6" y="6" width="32" height="3" fill="#FFF7E8" />
        <rect x="3" y="9" width="39" height="3" fill="#FFF7E8" />
        {/* Soft peach midtone */}
        <rect x="2" y="11" width="41" height="2" fill="#F9C8A6" />
        <rect x="5" y="13" width="35" height="2" fill="#F9C8A6" />
        <rect x="26" y="8" width="11" height="2" fill="#FCE0C4" />
        {/* Rose-terracotta underside */}
        <rect x="7" y="14" width="31" height="2" fill="#D98A74" />
        <rect x="11" y="16" width="22" height="1" fill="#C97460" />
      </svg>
    )
  }

  if (variant === 'medium') {
    return (
      <svg
        width="132"
        height="56"
        viewBox="0 0 33 14"
        shapeRendering="crispEdges"
        className="pixelated select-none"
        aria-hidden="true"
      >
        <rect x="10" y="2" width="8" height="2" fill="#FFF7E8" />
        <rect x="7" y="4" width="15" height="2" fill="#FFF7E8" />
        <rect x="4" y="6" width="24" height="3" fill="#FFF7E8" />
        <rect x="2" y="8" width="29" height="2" fill="#F9C8A6" />
        <rect x="4" y="10" width="25" height="2" fill="#F9C8A6" />
        <rect x="6" y="12" width="20" height="1" fill="#D98A74" />
      </svg>
    )
  }

  return (
    <svg
      width="96"
      height="44"
      viewBox="0 0 24 11"
      shapeRendering="crispEdges"
      className="pixelated select-none"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="7" height="2" fill="#FFF7E8" />
      <rect x="4" y="3" width="14" height="3" fill="#FFF7E8" />
      <rect x="2" y="6" width="20" height="2" fill="#F9C8A6" />
      <rect x="5" y="8" width="14" height="2" fill="#D98A74" />
    </svg>
  )
}

export const SunsetPixelSky: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #F4A582 0%, #F7B28B 28%, #FCC89B 60%, #FDE6B8 88%, #FFF0CE 100%)',
      }}
      aria-hidden="true"
    >
      {/* Subtle dithered horizon band */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(#D98A74 1px, transparent 1px)',
          backgroundSize: '6px 6px',
        }}
      />

      {/* Multi-layered drifting pixel clouds */}
      {CLOUDS.map((cloud) => (
        <div
          key={cloud.id}
          className={`absolute pixel-cloud-layer-${cloud.layer}`}
          style={{
            top: cloud.top,
            left: cloud.left,
            transform: `scale(${cloud.scale})`,
            transformOrigin: 'top left',
          }}
        >
          <PixelCloudSprite variant={cloud.variant} />
        </div>
      ))}
    </div>
  )
}
