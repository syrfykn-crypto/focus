import { PlantStage, IconSprout } from './pixels'

interface Props {
  totalSessions: number
}

const XP_PER_SESSION = 50
const XP_PER_LEVEL = 600

const STAGES = [
  { stage: 1 as const, xp: 100 },
  { stage: 2 as const, xp: 200 },
  { stage: 3 as const, xp: 300 },
  { stage: 4 as const, xp: 400 },
  { stage: 5 as const, xp: 500 },
]

export function GardenProgress({ totalSessions }: Props) {
  const totalXp = totalSessions * XP_PER_SESSION
  const xpInLevel = totalXp % XP_PER_LEVEL
  const currentStage = Math.min(5, Math.floor(xpInLevel / 100))

  return (
    <section className="card p-3 h-full">
      <div className="flex items-center gap-2 mb-2">
        <IconSprout />
        <h3 className="caption text-ink">garden progress</h3>
      </div>
      <div className="dotted-line mb-3" />

      <div className="flex items-end justify-between gap-0.5 overflow-x-auto pb-1">
        {STAGES.map((s, idx) => {
          const isCurrent = s.stage === currentStage
          const isReached = s.stage <= currentStage
          return (
            <div key={s.stage} className="flex items-end gap-0.5 shrink-0">
              <Slot
                stage={s.stage}
                xp={s.xp}
                reached={isReached}
                current={isCurrent}
              />
              {idx < STAGES.length - 1 && <ArrowRight />}
            </div>
          )
        })}
        <ArrowRight />
        <MysterySlot />
      </div>
    </section>
  )
}

function Slot({
  stage,
  xp,
  reached,
  current,
}: {
  stage: 1 | 2 | 3 | 4 | 5
  xp: number
  reached: boolean
  current: boolean
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="flex items-end justify-center"
        style={{
          width: 40,
          height: 40,
          background: current
            ? 'var(--color-primary-soft)'
            : reached
              ? 'var(--color-card-tint)'
              : 'var(--color-sky-soft)',
          border: `1.5px solid ${
            current
              ? 'var(--color-primary)'
              : 'var(--color-card-border)'
          }`,
          borderRadius: 10,
          opacity: reached ? 1 : 0.7,
        }}
      >
        <PlantStage stage={stage} scale={1.3} />
      </div>
      <p
        className="caption tabular"
        style={{
          fontSize: '0.55rem',
          color: current ? 'var(--color-primary)' : 'var(--color-ink-faint)',
          letterSpacing: '0.06em',
        }}
      >
        {xp} xp
      </p>
    </div>
  )
}

function MysterySlot() {
  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <div
        className="flex items-center justify-center font-display font-bold text-xl text-ink-faint"
        style={{
          width: 40,
          height: 40,
          background: 'var(--color-sky-soft)',
          border: '1.5px dashed var(--color-card-border)',
          borderRadius: 10,
        }}
        aria-label="next reward locked"
      >
        ?
      </div>
      <p
        className="caption tabular text-ink-faint"
        style={{ fontSize: '0.55rem', letterSpacing: '0.06em' }}
      >
        ???
      </p>
    </div>
  )
}

function ArrowRight() {
  return (
    <svg
      width="10"
      height="12"
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="mb-3.5 shrink-0"
    >
      <g fill="var(--color-card-border)">
        <rect x="2" y="6" width="8" height="2" />
        <rect x="8" y="4" width="2" height="6" />
        <rect x="10" y="5" width="2" height="4" />
        <rect x="9" y="3" width="1" height="1" />
        <rect x="9" y="10" width="1" height="1" />
      </g>
    </svg>
  )
}
