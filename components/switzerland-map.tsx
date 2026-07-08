import { SWITZERLAND_PATH, SWITZERLAND_VIEWBOX } from '@/lib/switzerland'

// Basel sits in the north-west corner of Switzerland. Coordinates in the
// 600x380 viewBox used to generate the country path.
const BASEL = { x: 205, y: 66 }

export function SwitzerlandMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox={SWITZERLAND_VIEWBOX}
      className={className}
      role="img"
      aria-label="Mapa de Suiza señalando Basilea"
    >
      <path d={SWITZERLAND_PATH} className="fill-brand" />
      {/* Basel marker */}
      <line
        x1={BASEL.x}
        y1={BASEL.y}
        x2={40}
        y2={BASEL.y}
        className="stroke-brand"
        strokeWidth={1.5}
      />
      <circle cx={BASEL.x} cy={BASEL.y} r={5} className="fill-brand" />
      <circle cx={BASEL.x} cy={BASEL.y} r={2.5} className="fill-background" />
    </svg>
  )
}
