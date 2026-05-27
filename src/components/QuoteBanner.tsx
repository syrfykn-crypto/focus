import { CloudSm } from './pixels'

export function QuoteBanner() {
  return (
    <div
      className="card-lavender px-4 py-2.5 flex items-center gap-3"
      style={{ borderRadius: 14 }}
    >
      <CloudSm scale={1.3} />
      <p className="font-display font-medium text-ink text-sm sm:text-base leading-snug flex-1">
        small steps every day lead to big changes.{' '}
        <span aria-hidden="true" style={{ display: 'inline-block' }}>
          <svg
            width="12"
            height="10"
            viewBox="0 0 14 12"
            aria-hidden="true"
            style={{ verticalAlign: 'middle' }}
          >
            <g fill="var(--color-primary)">
              <rect x="1" y="2" width="4" height="2" />
              <rect x="9" y="2" width="4" height="2" />
              <rect x="0" y="3" width="6" height="3" />
              <rect x="8" y="3" width="6" height="3" />
              <rect x="0" y="5" width="14" height="3" />
              <rect x="1" y="7" width="12" height="1" />
              <rect x="2" y="8" width="10" height="1" />
              <rect x="3" y="9" width="8" height="1" />
              <rect x="4" y="10" width="6" height="1" />
              <rect x="6" y="11" width="2" height="1" />
            </g>
          </svg>
        </span>
      </p>
    </div>
  )
}
