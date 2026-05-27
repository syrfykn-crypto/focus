import { CatOnCloud, Sun, IconCalendarFill, IconCloudSun } from './pixels'

interface Props {
  userName?: string
}

function greeting() {
  const h = new Date().getHours()
  if (h < 5) return 'still up'
  if (h < 12) return 'good morning'
  if (h < 17) return 'good afternoon'
  if (h < 21) return 'good evening'
  return 'good night'
}

export function Header({ userName = 'Alex' }: Props) {
  const now = new Date()
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' })
  const dateLine = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <header className="card px-4 py-3 flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-3 min-w-0">
        <CatOnCloud scale={1.5} />
        <div className="min-w-0">
          <h2 className="font-display font-semibold text-lg sm:text-xl text-ink leading-tight flex items-center gap-1.5 lower">
            <span className="truncate">
              {greeting()}, <span className="text-primary">{userName}</span>!
            </span>
            <Sun scale={1} />
          </h2>
          <p className="text-ink-soft text-xs font-body font-medium mt-0.5 lower">
            let&rsquo;s have a productive day!
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="card-soft px-3 py-1.5 flex items-center gap-2.5">
          <IconCalendarFill scale={1} />
          <div className="leading-tight">
            <p className="caption text-ink-soft" style={{ fontSize: '0.55rem' }}>
              {weekday}
            </p>
            <p className="font-display font-semibold text-xs text-ink tabular lower">
              {dateLine}
            </p>
          </div>
        </div>

        <div className="card-soft px-3 py-1.5 flex items-center gap-2.5">
          <IconCloudSun scale={1.2} />
          <div className="leading-tight">
            <p className="font-display font-bold text-xs text-ink tabular">24&deg;C</p>
            <p className="text-ink-soft text-[0.7rem] font-body font-medium lower">
              partly cloudy
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
