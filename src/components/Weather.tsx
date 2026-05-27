import { IconCloudSun } from './pixels'

export function Weather() {
  return (
    <section className="card p-3 h-full">
      <h3 className="caption text-ink mb-2">weather</h3>
      <div className="dotted-line mb-3" />

      <div className="flex items-center gap-2 mb-1.5">
        <IconCloudSun scale={1.6} />
        <p className="font-display font-bold text-xl text-ink leading-none tabular">
          24&deg;C
        </p>
      </div>

      <p className="text-ink-soft text-xs font-body font-semibold lower">
        partly cloudy
      </p>
      <p
        className="caption text-ink-faint mt-2"
        style={{ fontSize: '0.55rem', letterSpacing: '0.08em' }}
      >
        feels like 23&deg; &middot; light breeze
      </p>
    </section>
  )
}
