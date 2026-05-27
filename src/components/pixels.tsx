import type { CSSProperties, SVGProps } from 'react'

interface SpriteProps {
  className?: string
  style?: CSSProperties
  scale?: number
  accent?: boolean
  faded?: boolean
}

function svgSize(viewW: number, viewH: number, scale: number) {
  return { width: Math.round(viewW * scale), height: Math.round(viewH * scale) }
}

/* ============================================================
   CLOUDS
   ============================================================ */

export function CloudSm({ className, style, scale = 2, accent, faded }: SpriteProps) {
  const body = accent ? 'var(--color-sun-soft)' : 'var(--color-cloud)'
  const shade = accent ? 'var(--color-sun)' : 'var(--color-cloud-shade)'
  const op = faded ? 0.5 : 1
  const { width, height } = svgSize(20, 11, scale)
  return (
    <svg
      viewBox="0 0 20 11"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={{ ...style, opacity: op }}
      aria-hidden="true"
    >
      <g fill={body}>
        <rect x="5" y="1" width="3" height="1" />
        <rect x="11" y="1" width="4" height="1" />
        <rect x="4" y="2" width="5" height="1" />
        <rect x="10" y="2" width="6" height="1" />
        <rect x="3" y="3" width="14" height="1" />
        <rect x="2" y="4" width="16" height="1" />
        <rect x="1" y="5" width="18" height="2" />
      </g>
      <g fill={shade}>
        <rect x="1" y="7" width="18" height="1" />
        <rect x="2" y="8" width="16" height="1" />
        <rect x="3" y="9" width="14" height="1" />
      </g>
    </svg>
  )
}

export function CloudMd({ className, style, scale = 2, accent, faded }: SpriteProps) {
  const body = accent ? 'var(--color-sun-soft)' : 'var(--color-cloud)'
  const shade = accent ? 'var(--color-sun)' : 'var(--color-cloud-shade)'
  const op = faded ? 0.5 : 1
  const { width, height } = svgSize(32, 14, scale)
  return (
    <svg
      viewBox="0 0 32 14"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={{ ...style, opacity: op }}
      aria-hidden="true"
    >
      <g fill={body}>
        <rect x="19" y="1" width="6" height="1" />
        <rect x="7" y="2" width="4" height="1" />
        <rect x="17" y="2" width="9" height="1" />
        <rect x="5" y="3" width="8" height="1" />
        <rect x="16" y="3" width="11" height="1" />
        <rect x="4" y="4" width="24" height="1" />
        <rect x="3" y="5" width="26" height="1" />
        <rect x="2" y="6" width="28" height="1" />
        <rect x="1" y="7" width="30" height="2" />
      </g>
      <g fill={shade}>
        <rect x="1" y="9" width="30" height="1" />
        <rect x="2" y="10" width="28" height="1" />
        <rect x="4" y="11" width="24" height="1" />
      </g>
    </svg>
  )
}

export function CloudLg({ className, style, scale = 2, accent, faded }: SpriteProps) {
  const body = accent ? 'var(--color-sun-soft)' : 'var(--color-cloud)'
  const shade = accent ? 'var(--color-sun)' : 'var(--color-cloud-shade)'
  const op = faded ? 0.5 : 1
  const { width, height } = svgSize(48, 20, scale)
  return (
    <svg
      viewBox="0 0 48 20"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={{ ...style, opacity: op }}
      aria-hidden="true"
    >
      <g fill={body}>
        <rect x="29" y="2" width="8" height="1" />
        <rect x="9" y="3" width="6" height="1" />
        <rect x="27" y="3" width="12" height="1" />
        <rect x="7" y="4" width="10" height="1" />
        <rect x="26" y="4" width="15" height="1" />
        <rect x="6" y="5" width="36" height="1" />
        <rect x="4" y="6" width="40" height="1" />
        <rect x="3" y="7" width="42" height="1" />
        <rect x="2" y="8" width="44" height="3" />
      </g>
      <g fill={shade}>
        <rect x="2" y="11" width="44" height="1" />
        <rect x="3" y="12" width="42" height="1" />
        <rect x="4" y="13" width="40" height="1" />
        <rect x="6" y="14" width="36" height="1" />
        <rect x="9" y="15" width="30" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   SUN
   ============================================================ */

export function Sun({
  className,
  style,
  scale = 2,
  animated,
}: SpriteProps & { animated?: boolean }) {
  const yellow = 'var(--color-sun)'
  const deep = 'var(--color-sun-deep)'
  const { width, height } = svgSize(16, 16, scale)
  return (
    <svg
      viewBox="0 0 16 16"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill={deep}>
        <rect x="7" y="0" width="2" height="2" />
        <rect x="7" y="14" width="2" height="2" />
        <rect x="0" y="7" width="2" height="2" />
        <rect x="14" y="7" width="2" height="2" />
        <rect x="2" y="2" width="2" height="2" />
        <rect x="12" y="2" width="2" height="2" />
        <rect x="2" y="12" width="2" height="2" />
        <rect x="12" y="12" width="2" height="2" />
      </g>
      <g fill={yellow}>
        <rect x="5" y="4" width="6" height="1" />
        <rect x="4" y="5" width="8" height="1" />
        <rect x="4" y="6" width="8" height="4" />
        <rect x="4" y="10" width="8" height="1" />
        <rect x="5" y="11" width="6" height="1" />
      </g>
      {animated && (
        <g>
          <animate
            attributeName="opacity"
            values="1;0.7;1"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </g>
      )}
    </svg>
  )
}

/* ============================================================
   SIGIL (logo): a small sprout
   ============================================================ */

export function Sigil({ className, scale = 2 }: SpriteProps) {
  const { width, height } = svgSize(20, 18, scale)
  return (
    <svg
      viewBox="0 0 20 18"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* stem */}
      <g fill="var(--color-mint-stem)">
        <rect x="9" y="9" width="2" height="8" />
      </g>
      {/* left leaf */}
      <g fill="var(--color-mint-leaf)">
        <rect x="5" y="6" width="2" height="1" />
        <rect x="4" y="7" width="4" height="1" />
        <rect x="3" y="8" width="6" height="2" />
        <rect x="4" y="10" width="5" height="1" />
        <rect x="5" y="11" width="3" height="1" />
      </g>
      <g fill="var(--color-mint-deep)">
        <rect x="3" y="9" width="1" height="1" />
        <rect x="4" y="10" width="1" height="1" />
      </g>
      {/* right leaf */}
      <g fill="var(--color-mint-leaf)">
        <rect x="13" y="5" width="2" height="1" />
        <rect x="12" y="6" width="4" height="1" />
        <rect x="11" y="7" width="6" height="2" />
        <rect x="11" y="9" width="5" height="1" />
        <rect x="12" y="10" width="3" height="1" />
      </g>
      <g fill="var(--color-mint-deep)">
        <rect x="16" y="8" width="1" height="1" />
        <rect x="15" y="9" width="1" height="1" />
      </g>
      {/* sparkles */}
      <g fill="var(--color-sun-deep)">
        <rect x="2" y="3" width="1" height="1" />
        <rect x="17" y="2" width="1" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   BUNNY mascot — small white bunny sitting
   ============================================================ */

export function Bunny({ className, style, scale = 2 }: SpriteProps) {
  const body = 'var(--color-cloud)'
  const shade = 'var(--color-cloud-shade)'
  const ink = 'var(--color-ink)'
  const pink = 'var(--color-pink-deep)'
  const { width, height } = svgSize(16, 18, scale)
  return (
    <svg
      viewBox="0 0 16 18"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* ears outer */}
      <g fill={body}>
        <rect x="3" y="0" width="2" height="6" />
        <rect x="11" y="0" width="2" height="6" />
      </g>
      {/* ears inner */}
      <g fill={pink}>
        <rect x="4" y="1" width="0.5" height="4" opacity="0" />
        <rect x="4" y="2" width="1" height="3" fill={pink} opacity="0.6" />
        <rect x="11" y="2" width="1" height="3" fill={pink} opacity="0.6" />
      </g>
      {/* head */}
      <g fill={body}>
        <rect x="2" y="5" width="12" height="6" />
        <rect x="1" y="6" width="14" height="4" />
      </g>
      {/* head shade */}
      <g fill={shade}>
        <rect x="2" y="10" width="12" height="1" />
        <rect x="3" y="11" width="10" height="0.5" opacity="0" />
      </g>
      {/* eyes */}
      <g fill={ink}>
        <rect x="4" y="7" width="1" height="2" />
        <rect x="11" y="7" width="1" height="2" />
      </g>
      {/* nose */}
      <g fill={pink}>
        <rect x="7" y="9" width="2" height="1" />
      </g>
      {/* cheeks */}
      <g fill="var(--color-pink)" opacity="0.7">
        <rect x="3" y="9" width="1" height="1" />
        <rect x="12" y="9" width="1" height="1" />
      </g>
      {/* body sitting */}
      <g fill={body}>
        <rect x="3" y="11" width="10" height="6" />
        <rect x="2" y="12" width="12" height="4" />
        <rect x="4" y="17" width="8" height="1" />
      </g>
      {/* body shade */}
      <g fill={shade}>
        <rect x="3" y="16" width="10" height="1" />
        <rect x="2" y="15" width="1" height="1" />
        <rect x="13" y="15" width="1" height="1" />
      </g>
      {/* paws */}
      <g fill="var(--color-pink)" opacity="0.5">
        <rect x="4" y="16" width="2" height="1" />
        <rect x="10" y="16" width="2" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   CAT mascot — small sitting cat
   ============================================================ */

export function Cat({ className, style, scale = 2 }: SpriteProps) {
  const body = 'var(--color-cloud)'
  const shade = 'var(--color-cloud-shade)'
  const ink = 'var(--color-ink)'
  const pink = 'var(--color-pink-deep)'
  const { width, height } = svgSize(14, 14, scale)
  return (
    <svg
      viewBox="0 0 14 14"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* ear tips */}
      <g fill={body}>
        <rect x="1" y="2" width="3" height="2" />
        <rect x="10" y="2" width="3" height="2" />
      </g>
      <g fill={body}>
        <rect x="2" y="1" width="1" height="1" />
        <rect x="11" y="1" width="1" height="1" />
      </g>
      {/* head */}
      <g fill={body}>
        <rect x="1" y="4" width="12" height="5" />
        <rect x="2" y="3" width="10" height="1" />
      </g>
      {/* eyes */}
      <g fill={ink}>
        <rect x="4" y="5" width="1" height="2" />
        <rect x="9" y="5" width="1" height="2" />
      </g>
      {/* nose + mouth */}
      <g fill={pink}>
        <rect x="6" y="7" width="2" height="1" />
      </g>
      {/* cheeks */}
      <g fill="var(--color-pink)" opacity="0.55">
        <rect x="3" y="6" width="1" height="1" />
        <rect x="10" y="6" width="1" height="1" />
      </g>
      {/* body */}
      <g fill={body}>
        <rect x="2" y="9" width="10" height="4" />
        <rect x="3" y="13" width="8" height="1" />
      </g>
      {/* body shade */}
      <g fill={shade}>
        <rect x="2" y="12" width="10" height="1" />
      </g>
      {/* paws */}
      <g fill="var(--color-pink)" opacity="0.5">
        <rect x="3" y="12" width="2" height="1" />
        <rect x="9" y="12" width="2" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   FLOATING ISLAND — grass top, brown soil curved bottom
   ============================================================ */

export function FloatingIsland({
  className,
  style,
  scale = 2,
  width: viewWidth = 56,
}: SpriteProps & { width?: number }) {
  const viewH = 28
  const viewW = viewWidth
  const { width, height } = svgSize(viewW, viewH, scale)
  const grass = 'var(--color-mint)'
  const grassDeep = 'var(--color-mint-deep)'
  const soil = 'var(--color-soil)'
  const soilDeep = 'var(--color-soil-deep)'

  // Build grass top (curved upper edge)
  const grassRows: { y: number; x: number; w: number }[] = []
  grassRows.push({ y: 3, x: 8, w: viewW - 16 })
  grassRows.push({ y: 4, x: 5, w: viewW - 10 })
  grassRows.push({ y: 5, x: 3, w: viewW - 6 })
  grassRows.push({ y: 6, x: 2, w: viewW - 4 })
  grassRows.push({ y: 7, x: 1, w: viewW - 2 })

  // Soil rows (curved bottom)
  const soilRows: { y: number; x: number; w: number }[] = []
  soilRows.push({ y: 9, x: 0, w: viewW })
  soilRows.push({ y: 10, x: 0, w: viewW })
  soilRows.push({ y: 11, x: 1, w: viewW - 2 })
  soilRows.push({ y: 12, x: 2, w: viewW - 4 })
  soilRows.push({ y: 13, x: 3, w: viewW - 6 })
  soilRows.push({ y: 14, x: 5, w: viewW - 10 })
  soilRows.push({ y: 15, x: 7, w: viewW - 14 })
  soilRows.push({ y: 16, x: 10, w: viewW - 20 })
  soilRows.push({ y: 17, x: 14, w: viewW - 28 })
  soilRows.push({ y: 18, x: 18, w: viewW - 36 })

  return (
    <svg
      viewBox={`0 0 ${viewW} ${viewH}`}
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* grass body */}
      <g fill={grass}>
        {grassRows.map((r, i) => (
          <rect key={`g${i}`} x={r.x} y={r.y} width={r.w} height="1" />
        ))}
        <rect x="0" y="8" width={viewW} height="1" />
      </g>
      {/* grass tufts on top */}
      <g fill={grassDeep}>
        <rect x="10" y="2" width="1" height="2" />
        <rect x="11" y="1" width="1" height="1" />
        <rect x="18" y="2" width="1" height="1" />
        <rect x="26" y="1" width="1" height="2" />
        <rect x="27" y="0" width="1" height="1" />
        <rect x="34" y="2" width="1" height="1" />
        <rect x="42" y="1" width="1" height="2" />
      </g>
      {/* tiny flowers */}
      <g fill="var(--color-pink)">
        <rect x="14" y="3" width="1" height="1" />
        <rect x="22" y="3" width="1" height="1" />
        <rect x="38" y="3" width="1" height="1" />
      </g>
      <g fill="var(--color-sun)">
        <rect x="30" y="3" width="1" height="1" />
        <rect x="46" y="3" width="1" height="1" />
      </g>
      {/* soil */}
      <g fill={soil}>
        {soilRows.map((r, i) => (
          <rect key={`s${i}`} x={r.x} y={r.y} width={r.w} height="1" />
        ))}
      </g>
      <g fill={soilDeep}>
        <rect x="0" y="11" width={viewW} height="1" opacity="0.3" />
        <rect x="2" y="14" width="2" height="1" />
        <rect x="20" y="13" width="2" height="1" />
        <rect x={viewW - 8} y="14" width="2" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   PLANT GROWTH STAGES
   ============================================================ */

interface PlantProps {
  stage: 1 | 2 | 3 | 4 | 5
  className?: string
  scale?: number
}

export function PlantStage({ stage, className, scale = 2 }: PlantProps) {
  const { width, height } = svgSize(16, 18, scale)
  const stem = 'var(--color-mint-stem)'
  const leaf = 'var(--color-mint-leaf)'
  const leafDeep = 'var(--color-mint-deep)'
  const flower = 'var(--color-pink)'
  const flowerDeep = 'var(--color-pink-deep)'
  const center = 'var(--color-sun)'

  return (
    <svg
      viewBox="0 0 16 18"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* base soil pot bit */}
      <g fill="var(--color-soil)">
        <rect x="6" y="16" width="4" height="2" />
      </g>

      {stage === 1 && (
        <>
          {/* tiny sprout: two small leaves */}
          <g fill={stem}>
            <rect x="7" y="14" width="2" height="2" />
          </g>
          <g fill={leaf}>
            <rect x="5" y="12" width="2" height="2" />
            <rect x="9" y="12" width="2" height="2" />
            <rect x="4" y="13" width="1" height="1" />
            <rect x="11" y="13" width="1" height="1" />
          </g>
        </>
      )}

      {stage === 2 && (
        <>
          <g fill={stem}>
            <rect x="7" y="11" width="2" height="5" />
          </g>
          <g fill={leaf}>
            <rect x="4" y="9" width="3" height="2" />
            <rect x="9" y="9" width="3" height="2" />
            <rect x="3" y="10" width="1" height="1" />
            <rect x="12" y="10" width="1" height="1" />
            <rect x="5" y="11" width="2" height="1" />
            <rect x="9" y="11" width="2" height="1" />
          </g>
          <g fill={leafDeep}>
            <rect x="6" y="10" width="1" height="1" />
            <rect x="9" y="10" width="1" height="1" />
          </g>
        </>
      )}

      {stage === 3 && (
        <>
          <g fill={stem}>
            <rect x="7" y="8" width="2" height="8" />
          </g>
          {/* lower leaves */}
          <g fill={leaf}>
            <rect x="3" y="11" width="4" height="2" />
            <rect x="9" y="11" width="4" height="2" />
            <rect x="2" y="12" width="1" height="1" />
            <rect x="13" y="12" width="1" height="1" />
          </g>
          {/* upper leaves */}
          <g fill={leaf}>
            <rect x="4" y="7" width="3" height="2" />
            <rect x="9" y="7" width="3" height="2" />
            <rect x="3" y="8" width="1" height="1" />
            <rect x="12" y="8" width="1" height="1" />
          </g>
          {/* small bud */}
          <g fill={leafDeep}>
            <rect x="6" y="5" width="4" height="2" />
            <rect x="7" y="4" width="2" height="1" />
          </g>
        </>
      )}

      {stage === 4 && (
        <>
          <g fill={stem}>
            <rect x="7" y="7" width="2" height="9" />
          </g>
          <g fill={leaf}>
            <rect x="3" y="11" width="4" height="2" />
            <rect x="9" y="11" width="4" height="2" />
            <rect x="2" y="12" width="1" height="1" />
            <rect x="13" y="12" width="1" height="1" />
            <rect x="4" y="8" width="3" height="2" />
            <rect x="9" y="8" width="3" height="2" />
          </g>
          {/* bud opening */}
          <g fill={flower}>
            <rect x="5" y="3" width="6" height="4" />
            <rect x="6" y="2" width="4" height="1" />
            <rect x="4" y="4" width="1" height="2" />
            <rect x="11" y="4" width="1" height="2" />
          </g>
          <g fill={center}>
            <rect x="7" y="4" width="2" height="2" />
          </g>
        </>
      )}

      {stage === 5 && (
        <>
          <g fill={stem}>
            <rect x="7" y="9" width="2" height="7" />
          </g>
          {/* big leaves */}
          <g fill={leaf}>
            <rect x="2" y="11" width="5" height="2" />
            <rect x="9" y="11" width="5" height="2" />
            <rect x="1" y="12" width="1" height="1" />
            <rect x="14" y="12" width="1" height="1" />
            <rect x="3" y="13" width="3" height="1" />
            <rect x="10" y="13" width="3" height="1" />
          </g>
          {/* full bloom: 5-petal flower */}
          <g fill={flower}>
            <rect x="6" y="1" width="4" height="1" />
            <rect x="5" y="2" width="6" height="1" />
            <rect x="4" y="3" width="8" height="3" />
            <rect x="5" y="6" width="6" height="1" />
            <rect x="6" y="7" width="4" height="1" />
            <rect x="3" y="4" width="1" height="1" />
            <rect x="12" y="4" width="1" height="1" />
          </g>
          {/* deep petal accent */}
          <g fill={flowerDeep}>
            <rect x="4" y="5" width="1" height="1" />
            <rect x="11" y="5" width="1" height="1" />
            <rect x="6" y="6" width="1" height="1" />
            <rect x="9" y="6" width="1" height="1" />
          </g>
          {/* center */}
          <g fill={center}>
            <rect x="7" y="3" width="2" height="3" />
          </g>
        </>
      )}
    </svg>
  )
}

/* ============================================================
   AIRPLANE
   ============================================================ */

export function Airplane({ className, style, scale = 2 }: SpriteProps) {
  const { width, height } = svgSize(20, 12, scale)
  const body = 'var(--color-card)'
  const wing = 'var(--color-primary-soft)'
  const wingDeep = 'var(--color-primary)'
  const tail = 'var(--color-primary)'
  const window = 'var(--color-sky-deep)'
  return (
    <svg
      viewBox="0 0 20 12"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* body */}
      <g fill={body}>
        <rect x="3" y="4" width="13" height="4" />
        <rect x="2" y="5" width="15" height="2" />
        <rect x="16" y="4" width="1" height="4" />
      </g>
      {/* nose */}
      <g fill={body}>
        <rect x="17" y="5" width="1" height="2" />
      </g>
      {/* outline */}
      <g fill="var(--color-card-border)">
        <rect x="2" y="4" width="1" height="1" />
        <rect x="2" y="7" width="1" height="1" />
        <rect x="3" y="3" width="13" height="1" />
        <rect x="3" y="8" width="13" height="1" />
        <rect x="16" y="3" width="1" height="1" />
        <rect x="16" y="8" width="1" height="1" />
        <rect x="17" y="4" width="1" height="1" />
        <rect x="17" y="7" width="1" height="1" />
        <rect x="18" y="5" width="1" height="2" />
      </g>
      {/* windows */}
      <g fill={window}>
        <rect x="5" y="5" width="1" height="1" />
        <rect x="7" y="5" width="1" height="1" />
        <rect x="9" y="5" width="1" height="1" />
        <rect x="11" y="5" width="1" height="1" />
      </g>
      {/* wing */}
      <g fill={wing}>
        <rect x="7" y="6" width="6" height="3" />
        <rect x="8" y="9" width="4" height="1" />
      </g>
      <g fill={wingDeep}>
        <rect x="7" y="8" width="6" height="1" />
      </g>
      {/* tail fin */}
      <g fill={tail}>
        <rect x="2" y="2" width="3" height="3" />
        <rect x="3" y="1" width="2" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   STAR / SPARKLE
   ============================================================ */

export function Star({ className, style, scale = 2 }: SpriteProps) {
  const { width, height } = svgSize(8, 8, scale)
  const fill = 'var(--color-sun-deep)'
  const inner = 'var(--color-sun)'
  return (
    <svg
      viewBox="0 0 8 8"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill={fill}>
        <rect x="3" y="0" width="2" height="2" />
        <rect x="3" y="6" width="2" height="2" />
        <rect x="0" y="3" width="2" height="2" />
        <rect x="6" y="3" width="2" height="2" />
      </g>
      <g fill={inner}>
        <rect x="3" y="2" width="2" height="4" />
        <rect x="2" y="3" width="4" height="2" />
      </g>
    </svg>
  )
}

export function Sparkle({ className, style, scale = 1.5 }: SpriteProps) {
  const { width, height } = svgSize(6, 6, scale)
  return (
    <svg
      viewBox="0 0 6 6"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill="var(--color-sun-deep)">
        <rect x="2" y="0" width="2" height="1" />
        <rect x="2" y="5" width="2" height="1" />
        <rect x="0" y="2" width="1" height="2" />
        <rect x="5" y="2" width="1" height="2" />
      </g>
      <g fill="var(--color-sun)">
        <rect x="2" y="2" width="2" height="2" />
        <rect x="1" y="2" width="1" height="2" />
        <rect x="4" y="2" width="1" height="2" />
        <rect x="2" y="1" width="2" height="4" />
      </g>
    </svg>
  )
}

/* ============================================================
   TEACUP & RAINBOW (break icons)
   ============================================================ */

export function Teacup({ className, scale = 2 }: SpriteProps) {
  const { width, height } = svgSize(16, 14, scale)
  return (
    <svg
      viewBox="0 0 16 14"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* steam */}
      <g fill="var(--color-cloud-edge)" opacity="0.7">
        <rect x="5" y="0" width="1" height="2" />
        <rect x="7" y="1" width="1" height="2" />
        <rect x="9" y="0" width="1" height="2" />
        <rect x="6" y="2" width="1" height="1" />
        <rect x="8" y="3" width="1" height="1" />
      </g>
      {/* cup body */}
      <g fill="var(--color-cloud)">
        <rect x="3" y="5" width="9" height="6" />
        <rect x="4" y="11" width="7" height="1" />
      </g>
      {/* tea fill */}
      <g fill="var(--color-soil)">
        <rect x="4" y="6" width="7" height="1" />
      </g>
      {/* cup outline */}
      <g fill="var(--color-card-border)">
        <rect x="3" y="4" width="9" height="1" />
        <rect x="2" y="5" width="1" height="6" />
        <rect x="12" y="5" width="1" height="6" />
        <rect x="3" y="11" width="1" height="1" />
        <rect x="11" y="11" width="1" height="1" />
        <rect x="4" y="12" width="7" height="1" />
      </g>
      {/* handle */}
      <g fill="var(--color-card-border)">
        <rect x="13" y="6" width="1" height="1" />
        <rect x="14" y="7" width="1" height="2" />
        <rect x="13" y="9" width="1" height="1" />
      </g>
      {/* saucer */}
      <g fill="var(--color-cloud-shade)">
        <rect x="1" y="12" width="14" height="1" />
        <rect x="2" y="13" width="12" height="1" />
      </g>
    </svg>
  )
}

export function Rainbow({ className, scale = 2 }: SpriteProps) {
  const { width, height } = svgSize(16, 12, scale)
  return (
    <svg
      viewBox="0 0 16 12"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-pink)">
        <rect x="4" y="3" width="8" height="1" />
        <rect x="3" y="4" width="1" height="1" />
        <rect x="12" y="4" width="1" height="1" />
        <rect x="2" y="5" width="1" height="3" />
        <rect x="13" y="5" width="1" height="3" />
      </g>
      <g fill="var(--color-peach)">
        <rect x="4" y="4" width="8" height="1" />
        <rect x="3" y="5" width="1" height="3" />
        <rect x="12" y="5" width="1" height="3" />
      </g>
      <g fill="var(--color-sun)">
        <rect x="4" y="5" width="8" height="1" />
      </g>
      <g fill="var(--color-mint)">
        <rect x="4" y="6" width="8" height="1" />
      </g>
      <g fill="var(--color-primary-soft)">
        <rect x="4" y="7" width="8" height="1" />
      </g>
      {/* small clouds */}
      <g fill="var(--color-cloud)">
        <rect x="0" y="7" width="4" height="2" />
        <rect x="1" y="6" width="3" height="1" />
        <rect x="12" y="7" width="4" height="2" />
        <rect x="12" y="6" width="3" height="1" />
      </g>
      <g fill="var(--color-cloud-shade)">
        <rect x="0" y="9" width="4" height="1" />
        <rect x="12" y="9" width="4" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   GLYPHS for tasks: sprout-check
   ============================================================ */

export function GlyphCloudPending({ className }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={28}
      height={28}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-card)" stroke="var(--color-card-border)" strokeWidth="1.5">
        <rect x="3" y="3" width="16" height="16" rx="6" />
      </g>
    </svg>
  )
}

export function GlyphCloudDone({ className }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={28}
      height={28}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-mint)" stroke="var(--color-mint-deep)" strokeWidth="1.5">
        <rect x="3" y="3" width="16" height="16" rx="6" />
      </g>
      {/* sprout inside */}
      <g fill="var(--color-mint-stem)">
        <rect x="10" y="11" width="2" height="6" />
      </g>
      <g fill="var(--color-card)">
        <rect x="6" y="9" width="3" height="2" />
        <rect x="13" y="8" width="3" height="2" />
        <rect x="7" y="11" width="2" height="1" />
        <rect x="13" y="10" width="2" height="1" />
      </g>
      <g fill="var(--color-mint-leaf)">
        <rect x="6" y="9" width="3" height="2" opacity="0.7" />
        <rect x="13" y="8" width="3" height="2" opacity="0.7" />
      </g>
    </svg>
  )
}

/* ============================================================
   NAV ICONS
   ============================================================ */

interface NavIconProps {
  className?: string
  active?: boolean
}

function NavBase({
  active,
  children,
  ...rest
}: SVGProps<SVGSVGElement> & { active?: boolean }) {
  const color = active ? 'var(--color-primary)' : 'currentColor'
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      stroke={color}
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconCloud({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <path d="M5 13 Q3 13 3 11 Q3 9 5 9 Q5 6 8 6 Q11 6 11 9 Q14 9 14 11 Q14 13 12 13 Z" />
    </NavBase>
  )
}

export function IconSprout({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <path d="M10 16 L10 9" />
      <path d="M10 11 Q6 11 5 7 Q9 7 10 11 Z" fill={active ? 'var(--color-primary-soft)' : 'currentColor'} fillOpacity={active ? 1 : 0.15} />
      <path d="M10 9 Q14 9 15 5 Q11 5 10 9 Z" fill={active ? 'var(--color-primary-soft)' : 'currentColor'} fillOpacity={active ? 1 : 0.15} />
    </NavBase>
  )
}

export function IconTarget({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <circle cx="10" cy="10" r="6" />
      <circle cx="10" cy="10" r="2.5" />
    </NavBase>
  )
}

export function IconMusic({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <path d="M8 14 L8 5 L15 4 L15 12" />
      <circle cx="6.5" cy="14" r="1.7" />
      <circle cx="13.5" cy="12" r="1.7" />
    </NavBase>
  )
}

export function IconJournal({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <path d="M5 4 L14 4 Q15 4 15 5 L15 16 L5 16 Z" />
      <path d="M5 4 L5 16" />
      <path d="M8 8 L13 8" />
      <path d="M8 11 L13 11" />
    </NavBase>
  )
}

export function IconCalendar({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <rect x="4" y="5" width="12" height="11" />
      <path d="M4 8 L16 8" />
      <path d="M7 4 L7 6" />
      <path d="M13 4 L13 6" />
      <rect x="7" y="11" width="2" height="2" fill={active ? 'var(--color-primary)' : 'currentColor'} />
    </NavBase>
  )
}

export function IconStats({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <path d="M4 16 L16 16" />
      <rect x="5" y="11" width="2" height="5" />
      <rect x="9" y="8" width="2" height="8" />
      <rect x="13" y="6" width="2" height="10" />
    </NavBase>
  )
}

export function IconSettings({ className, active }: NavIconProps) {
  return (
    <NavBase active={active} className={className}>
      <circle cx="10" cy="10" r="2.5" />
      <path d="M10 4 L10 6 M10 14 L10 16 M4 10 L6 10 M14 10 L16 10 M5.7 5.7 L7 7 M13 13 L14.3 14.3 M5.7 14.3 L7 13 M13 7 L14.3 5.7" />
    </NavBase>
  )
}

export function IconStar({ className, scale = 1 }: SpriteProps) {
  const size = Math.round(18 * scale)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-sun-deep)">
        <rect x="7" y="1" width="4" height="2" />
        <rect x="6" y="3" width="6" height="2" />
        <rect x="4" y="5" width="10" height="4" />
        <rect x="5" y="9" width="8" height="2" />
        <rect x="3" y="6" width="2" height="2" />
        <rect x="13" y="6" width="2" height="2" />
        <rect x="6" y="11" width="2" height="2" />
        <rect x="10" y="11" width="2" height="2" />
        <rect x="4" y="13" width="2" height="2" />
        <rect x="12" y="13" width="2" height="2" />
      </g>
      <g fill="var(--color-sun)">
        <rect x="7" y="3" width="4" height="6" />
        <rect x="5" y="6" width="8" height="2" />
        <rect x="6" y="9" width="6" height="1" />
      </g>
    </svg>
  )
}

export function IconHeart({ className, scale = 1 }: SpriteProps) {
  const size = Math.round(16 * scale)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 14"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-pink-deep)">
        <rect x="2" y="2" width="3" height="1" />
        <rect x="11" y="2" width="3" height="1" />
        <rect x="1" y="3" width="5" height="2" />
        <rect x="10" y="3" width="5" height="2" />
        <rect x="1" y="5" width="14" height="3" />
        <rect x="2" y="8" width="12" height="1" />
        <rect x="3" y="9" width="10" height="1" />
        <rect x="4" y="10" width="8" height="1" />
        <rect x="5" y="11" width="6" height="1" />
        <rect x="6" y="12" width="4" height="1" />
        <rect x="7" y="13" width="2" height="1" />
      </g>
      <g fill="var(--color-pink)">
        <rect x="2" y="4" width="3" height="1" />
        <rect x="11" y="4" width="3" height="1" />
        <rect x="3" y="5" width="2" height="1" />
        <rect x="11" y="5" width="2" height="1" />
      </g>
    </svg>
  )
}

export function IconFire({ className, scale = 1 }: SpriteProps) {
  const size = Math.round(14 * scale)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-fire)">
        <rect x="6" y="0" width="2" height="2" />
        <rect x="5" y="2" width="4" height="2" />
        <rect x="4" y="4" width="6" height="2" />
        <rect x="3" y="6" width="8" height="3" />
        <rect x="2" y="9" width="10" height="4" />
        <rect x="3" y="13" width="8" height="1" />
      </g>
      <g fill="var(--color-sun-deep)">
        <rect x="6" y="6" width="2" height="2" />
        <rect x="5" y="8" width="4" height="3" />
        <rect x="4" y="11" width="6" height="2" />
      </g>
      <g fill="var(--color-sun)">
        <rect x="6" y="9" width="2" height="2" />
      </g>
    </svg>
  )
}

export function IconCalendarFill({ className, scale = 1 }: SpriteProps) {
  const size = Math.round(16 * scale)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <g fill="var(--color-card)" stroke="var(--color-primary)" strokeWidth="1.5">
        <rect x="2" y="3" width="12" height="11" rx="2" />
      </g>
      <g fill="var(--color-primary-soft)">
        <rect x="3" y="4" width="10" height="2" />
      </g>
      <g fill="var(--color-primary)">
        <rect x="5" y="8" width="2" height="2" />
        <rect x="9" y="8" width="2" height="2" />
        <rect x="5" y="11" width="2" height="2" />
      </g>
    </svg>
  )
}

export function IconCloudSun({ className, scale = 1 }: SpriteProps) {
  const size = Math.round(20 * scale)
  return (
    <svg
      width={size}
      height={size * 0.8}
      viewBox="0 0 20 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* sun */}
      <g fill="var(--color-sun)">
        <rect x="11" y="2" width="4" height="4" />
        <rect x="10" y="3" width="6" height="2" />
        <rect x="12" y="1" width="2" height="1" />
        <rect x="12" y="6" width="2" height="1" />
        <rect x="9" y="3" width="1" height="2" />
        <rect x="16" y="3" width="1" height="2" />
      </g>
      <g fill="var(--color-sun-deep)">
        <rect x="12" y="2" width="2" height="1" />
        <rect x="14" y="5" width="1" height="1" />
      </g>
      {/* cloud */}
      <g fill="var(--color-cloud)">
        <rect x="4" y="7" width="4" height="1" />
        <rect x="2" y="8" width="9" height="3" />
        <rect x="1" y="9" width="11" height="2" />
      </g>
      <g fill="var(--color-cloud-shade)">
        <rect x="2" y="11" width="9" height="1" />
        <rect x="3" y="12" width="7" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   PIXEL WINDOW SCENE (lofi corner)
   ============================================================ */

export function WindowScene({ className }: SpriteProps) {
  return (
    <svg
      viewBox="0 0 96 56"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* sky inside window */}
      <defs>
        <linearGradient id="lofi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-sky-soft)" />
          <stop offset="60%" stopColor="var(--color-sky)" />
          <stop offset="100%" stopColor="var(--color-sky-deep)" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="96" height="56" fill="url(#lofi-sky)" />

      {/* clouds */}
      <g fill="var(--color-cloud)">
        <rect x="8" y="8" width="14" height="3" />
        <rect x="7" y="9" width="16" height="2" />
        <rect x="60" y="6" width="20" height="3" />
        <rect x="59" y="7" width="22" height="2" />
        <rect x="30" y="14" width="14" height="2" />
      </g>
      <g fill="var(--color-cloud-shade)">
        <rect x="7" y="11" width="16" height="1" />
        <rect x="59" y="9" width="22" height="1" />
        <rect x="30" y="16" width="14" height="1" />
      </g>

      {/* distant city silhouette */}
      <g fill="var(--color-sky-storm)" opacity="0.55">
        <rect x="6" y="30" width="6" height="14" />
        <rect x="12" y="34" width="4" height="10" />
        <rect x="16" y="28" width="8" height="16" />
        <rect x="24" y="32" width="5" height="12" />
        <rect x="29" y="26" width="6" height="18" />
        <rect x="35" y="34" width="4" height="10" />
        <rect x="39" y="30" width="7" height="14" />
        <rect x="46" y="28" width="5" height="16" />
        <rect x="51" y="33" width="4" height="11" />
        <rect x="55" y="29" width="6" height="15" />
        <rect x="61" y="34" width="3" height="10" />
        <rect x="64" y="30" width="6" height="14" />
        <rect x="70" y="32" width="5" height="12" />
        <rect x="75" y="28" width="6" height="16" />
        <rect x="81" y="34" width="3" height="10" />
        <rect x="84" y="30" width="6" height="14" />
      </g>

      {/* windows lit (tiny) */}
      <g fill="var(--color-sun)" opacity="0.7">
        <rect x="18" y="32" width="1" height="1" />
        <rect x="20" y="34" width="1" height="1" />
        <rect x="31" y="30" width="1" height="1" />
        <rect x="41" y="34" width="1" height="1" />
        <rect x="47" y="32" width="1" height="1" />
        <rect x="56" y="33" width="1" height="1" />
        <rect x="66" y="34" width="1" height="1" />
        <rect x="76" y="32" width="1" height="1" />
        <rect x="86" y="34" width="1" height="1" />
      </g>

      {/* window sill */}
      <rect x="0" y="44" width="96" height="3" fill="var(--color-soil)" />
      <rect x="0" y="47" width="96" height="2" fill="var(--color-soil-deep)" />

      {/* plant pots */}
      <g fill="var(--color-soil-deep)">
        <rect x="4" y="40" width="8" height="4" />
        <rect x="78" y="38" width="10" height="6" />
      </g>
      <g fill="var(--color-mint-leaf)">
        <rect x="5" y="34" width="6" height="6" />
        <rect x="4" y="35" width="8" height="2" />
        <rect x="78" y="32" width="10" height="6" />
        <rect x="77" y="33" width="12" height="2" />
        <rect x="79" y="30" width="8" height="2" />
      </g>
      <g fill="var(--color-mint-stem)">
        <rect x="6" y="36" width="1" height="2" />
        <rect x="9" y="36" width="1" height="2" />
        <rect x="80" y="34" width="1" height="2" />
        <rect x="83" y="33" width="1" height="3" />
        <rect x="86" y="34" width="1" height="2" />
      </g>
      <g fill="var(--color-pink)">
        <rect x="83" y="30" width="2" height="1" />
      </g>
    </svg>
  )
}

/* ============================================================
   PixelBunnyOnCloud — small composite for header use
   ============================================================ */

export function CatOnCloud({ className, scale = 2 }: SpriteProps) {
  const { width, height } = svgSize(28, 22, scale)
  return (
    <svg
      viewBox="0 0 28 22"
      width={width}
      height={height}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* cloud */}
      <g fill="var(--color-cloud)">
        <rect x="6" y="14" width="16" height="4" />
        <rect x="4" y="15" width="20" height="3" />
        <rect x="3" y="16" width="22" height="2" />
        <rect x="8" y="13" width="12" height="1" />
      </g>
      <g fill="var(--color-cloud-shade)">
        <rect x="3" y="18" width="22" height="1" />
        <rect x="5" y="19" width="18" height="1" />
        <rect x="8" y="20" width="12" height="1" />
      </g>
      {/* cat on top */}
      <g fill="var(--color-cloud)">
        {/* ear tips */}
        <rect x="9" y="3" width="2" height="2" />
        <rect x="17" y="3" width="2" height="2" />
        <rect x="10" y="2" width="1" height="1" />
        <rect x="17" y="2" width="1" height="1" />
        {/* head */}
        <rect x="9" y="5" width="10" height="5" />
        <rect x="8" y="6" width="12" height="3" />
        {/* body */}
        <rect x="9" y="10" width="10" height="3" />
      </g>
      {/* eyes */}
      <g fill="var(--color-ink)">
        <rect x="11" y="7" width="1" height="2" />
        <rect x="16" y="7" width="1" height="2" />
      </g>
      {/* nose */}
      <g fill="var(--color-pink-deep)">
        <rect x="13" y="8" width="2" height="1" />
      </g>
      {/* cheeks */}
      <g fill="var(--color-pink)" opacity="0.6">
        <rect x="10" y="8" width="1" height="1" />
        <rect x="17" y="8" width="1" height="1" />
      </g>
      {/* paws */}
      <g fill="var(--color-pink)" opacity="0.5">
        <rect x="10" y="12" width="2" height="1" />
        <rect x="16" y="12" width="2" height="1" />
      </g>
      {/* sparkle */}
      <g fill="var(--color-sun-deep)">
        <rect x="24" y="1" width="1" height="1" />
        <rect x="2" y="6" width="1" height="1" />
      </g>
    </svg>
  )
}
