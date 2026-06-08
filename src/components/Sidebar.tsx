import {
  Sigil,
  Bunny,
  IconCloud,
  IconSprout,
  IconTarget,
  IconMusic,
  IconJournal,
  IconCalendar,
  IconStats,
  IconSettings,
} from './pixels'

interface Props {
  totalSessions: number
}

const XP_PER_SESSION = 50
const XP_PER_LEVEL = 600

type NavKey =
  | 'today'
  | 'garden'
  | 'focus'
  | 'music'
  | 'journal'
  | 'calendar'
  | 'stats'
  | 'settings'

const NAV_ITEMS: { key: NavKey; label: string; Icon: typeof IconCloud }[] = [
  { key: 'today', label: 'today', Icon: IconCloud },
  { key: 'garden', label: 'garden', Icon: IconSprout },
  { key: 'focus', label: 'focus', Icon: IconTarget },
  { key: 'music', label: 'music', Icon: IconMusic },
  { key: 'journal', label: 'journal', Icon: IconJournal },
  { key: 'calendar', label: 'calendar', Icon: IconCalendar },
  { key: 'stats', label: 'stats', Icon: IconStats },
  { key: 'settings', label: 'settings', Icon: IconSettings },
]

export function Sidebar({ totalSessions }: Props) {
  const totalXp = totalSessions * XP_PER_SESSION
  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1
  const xpInLevel = totalXp % XP_PER_LEVEL
  const pct = (xpInLevel / XP_PER_LEVEL) * 100

  return (
    <aside className="card p-4 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-1 shrink-0">
        <Sigil scale={1.2} />
        <h1
          className="font-display font-bold text-[1.45rem] leading-none lower"
          style={{ color: 'var(--color-primary)' }}
        >
          focusflow
        </h1>
      </div>
      <p className="text-ink-faint text-[0.7rem] font-body font-medium ml-1 mb-4 lower shrink-0">
        a quiet study garden
      </p>

      <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5 lg:gap-1 mb-3 shrink-0">
        {NAV_ITEMS.map(({ key, label, Icon }) => {
          const isActive = key === 'today'
          return (
            <button
              key={key}
              type="button"
              className={
                isActive
                  ? 'nav-item nav-item-active w-full'
                  : 'nav-item w-full'
              }
              aria-current={isActive ? 'page' : undefined}
              disabled={!isActive}
              style={{
                padding: '6px 12px',
                fontSize: '0.85rem',
                ...(!isActive ? { cursor: 'not-allowed', opacity: 0.7 } : {}),
              }}
            >
              <Icon active={isActive} />
              <span>{label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-auto shrink-0">
        <GardenLevelCard
          level={level}
          xpInLevel={xpInLevel}
          xpPerLevel={XP_PER_LEVEL}
          pct={pct}
        />
      </div>
    </aside>
  )
}

function GardenLevelCard({
  level,
  xpInLevel,
  xpPerLevel,
  pct,
}: {
  level: number
  xpInLevel: number
  xpPerLevel: number
  pct: number
}) {
  return (
    <div className="card-mint p-3">
      <div className="flex items-baseline justify-between mb-1">
        <h3 className="font-display font-bold text-sm text-ink lower">
          my garden
        </h3>
        <span className="font-display font-bold text-xs text-mint-deep tabular">
          Lvl {level}
        </span>
      </div>

      <div className="xp-track mb-1" style={{ height: 6 }}>
        <div className="xp-fill" style={{ width: `${pct}%` }} />
      </div>
      <p
        className="caption tabular text-ink-faint"
        style={{ fontSize: '0.55rem', letterSpacing: '0.1em' }}
      >
        {xpInLevel} / {xpPerLevel} xp
      </p>

      <div className="mt-2 flex justify-center">
        <BunnyOnGrass />
      </div>

      <p className="mt-2 text-center text-[0.65rem] font-body font-medium text-ink-soft leading-snug lower">
        keep focusing,
        <br />
        watch your garden grow! 🌱
      </p>
    </div>
  )
}

function BunnyOnGrass() {
  return (
    <div className="relative" style={{ width: 72, height: 50 }}>
      <svg
        viewBox="0 0 45 32"
        width="72"
        height="50"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0"
      >
        <g fill="var(--color-cloud)" opacity="0.6">
          <rect x="2" y="24" width="6" height="3" />
          <rect x="36" y="25" width="7" height="3" />
        </g>
        <g fill="var(--color-mint-leaf)">
          <rect x="8" y="14" width="29" height="6" />
          <rect x="10" y="13" width="25" height="1" />
          <rect x="7" y="15" width="1" height="4" />
          <rect x="37" y="15" width="1" height="4" />
        </g>
        <g fill="var(--color-mint-stem)">
          <rect x="11" y="12" width="1" height="1" />
          <rect x="16" y="12" width="1" height="1" />
          <rect x="22" y="11" width="1" height="2" />
          <rect x="29" y="12" width="1" height="1" />
          <rect x="33" y="11" width="1" height="2" />
        </g>
        <g fill="var(--color-soil)">
          <rect x="9" y="20" width="27" height="3" />
          <rect x="11" y="23" width="23" height="1" />
        </g>
        <g fill="var(--color-soil-deep)">
          <rect x="8" y="20" width="1" height="3" />
          <rect x="36" y="20" width="1" height="3" />
        </g>
        <g fill="var(--color-pink)">
          <rect x="14" y="12" width="1" height="1" />
        </g>
        <g fill="var(--color-sun)">
          <rect x="26" y="12" width="1" height="1" />
        </g>
        <g fill="var(--color-cloud)">
          <rect x="5" y="12" width="1" height="8" />
          <rect x="3" y="14" width="3" height="1" />
        </g>
      </svg>
      <div
        className="absolute"
        style={{ left: '50%', top: 0, transform: 'translateX(-50%)' }}
      >
        <Bunny scale={1.3} />
      </div>
    </div>
  )
}
