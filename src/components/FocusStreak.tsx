import { IconFire, CloudSm } from './pixels'

interface Props {
  garden: Record<string, number>
}

function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getWeekDates(): Date[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dow = today.getDay()
  const offsetToMon = dow === 0 ? -6 : 1 - dow
  const mon = new Date(today)
  mon.setDate(today.getDate() + offsetToMon)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon)
    d.setDate(mon.getDate() + i)
    return d
  })
}

function computeStreak(garden: Record<string, number>): number {
  let streak = 0
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  // Today may not have a session yet; the streak is still alive as long
  // as yesterday counts. Only break when we hit a fully missed day.
  if ((garden[dateKey(cursor)] ?? 0) === 0) {
    cursor.setDate(cursor.getDate() - 1)
    if ((garden[dateKey(cursor)] ?? 0) === 0) {
      return 0
    }
  }

  for (let i = 0; i < 365; i++) {
    const k = dateKey(cursor)
    if ((garden[k] ?? 0) > 0) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else {
      break
    }
  }
  return streak
}

export function FocusStreak({ garden }: Props) {
  const streak = computeStreak(garden)
  const dates = getWeekDates()
  const todayK = dateKey(new Date())

  return (
    <section className="card p-3 h-full">
      <h3 className="caption text-ink mb-2">focus streak</h3>
      <div className="dotted-line mb-3" />

      <div className="flex items-baseline gap-1.5 mb-0.5">
        <p className="font-display font-semibold text-ink text-sm lower leading-tight">
          you&rsquo;re on fire!
        </p>
        <IconFire scale={0.9} />
      </div>
      <p className="font-display font-bold text-xl text-ink leading-none mb-3 tabular">
        {streak} <span className="text-sm text-ink-soft lower font-semibold">days</span>
      </p>

      <div className="grid grid-cols-7 gap-1">
        {dates.map((d) => {
          const k = dateKey(d)
          const count = garden[k] ?? 0
          const isToday = k === todayK
          const isFuture =
            d.getTime() > new Date().setHours(23, 59, 59, 999)
          const filled = count > 0
          const dayInitial = d
            .toLocaleDateString('en-US', { weekday: 'short' })
            .slice(0, 1)
            .toLowerCase()
          return (
            <div key={k} className="flex flex-col items-center gap-0.5">
              <div
                className="flex items-center justify-center"
                style={{
                  width: 22,
                  height: 18,
                  opacity: isFuture ? 0.35 : 1,
                  filter: filled ? 'none' : 'saturate(0.4) opacity(0.55)',
                }}
              >
                <CloudSm scale={1} accent={filled} faded={!filled && !isToday} />
              </div>
              <span
                className={`text-[0.6rem] font-body font-semibold tabular lower ${
                  isToday ? 'text-primary' : 'text-ink-faint'
                }`}
              >
                {dayInitial}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
