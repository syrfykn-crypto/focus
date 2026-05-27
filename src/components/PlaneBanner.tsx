import { Airplane, CloudSm } from './pixels'

export function PlaneBanner() {
  return (
    <div className="relative w-full flex items-center justify-center py-1">
      <div
        className="absolute"
        style={{ left: '6%', top: 0, opacity: 0.5 }}
        aria-hidden="true"
      >
        <CloudSm scale={1} />
      </div>
      <div
        className="absolute"
        style={{ right: '8%', top: -2, opacity: 0.55 }}
        aria-hidden="true"
      >
        <CloudSm scale={1.1} />
      </div>

      <div className="flex items-center gap-2 flex-wrap justify-center">
        <div className="plane-glide shrink-0">
          <Airplane scale={1.8} />
        </div>
        <Ribbon>
          focus is the seed,&nbsp;
          <span className="text-mint-deep">consistency</span> is the water,&nbsp;
          <span className="text-pink-deep">growth</span> is the result.
        </Ribbon>
      </div>
    </div>
  )
}

function Ribbon({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="px-4 py-1.5 font-display font-medium text-ink text-xs sm:text-sm"
      style={{
        background: 'var(--color-card)',
        border: '1.5px solid var(--color-card-border)',
        borderRadius: 999,
        boxShadow: '0 2px 0 0 var(--color-card-shadow)',
      }}
    >
      {children}
    </div>
  )
}
