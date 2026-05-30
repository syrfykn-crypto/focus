import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  IconCloud,
  IconMusic,
  Sparkle,
  Star,
  Bunny,
  FloatingIsland,
  Teacup,
  Rainbow,
} from './pixels'

type Mode = 'focus' | 'short' | 'long'

const DURATIONS: Record<Mode, number> = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
}

const LABELS: Record<Mode, string> = {
  focus: 'focus session',
  short: 'short break',
  long: 'long break',
}

function playChime() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext
    const ctx = new Ctx()
    const tone = (freq: number, start: number, len: number, gain = 0.18) => {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.connect(g)
      g.connect(ctx.destination)
      osc.frequency.value = freq
      osc.type = 'triangle'
      g.gain.setValueAtTime(0, start)
      g.gain.linearRampToValueAtTime(gain, start + 0.04)
      g.gain.exponentialRampToValueAtTime(0.0001, start + len)
      osc.start(start)
      osc.stop(start + len)
    }
    const t = ctx.currentTime
    tone(659.25, t, 0.5, 0.18)
    tone(783.99, t + 0.18, 0.6, 0.16)
    tone(1046.5, t + 0.42, 0.8, 0.14)
  } catch {
    /* ignore */
  }
}

interface Props {
  onFocusComplete: () => void
  todaySessions: number
}

export function Timer({ onFocusComplete, todaySessions }: Props) {
  const [mode, setMode] = useState<Mode>('focus')
  const [timeLeft, setTimeLeft] = useState<number>(DURATIONS.focus)
  const [running, setRunning] = useState(false)
  const [endTime, setEndTime] = useState<number | null>(null)
  const [showComplete, setShowComplete] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const notifiedRef = useRef(false)

  const duration = DURATIONS[mode]
  const progress = (duration - timeLeft) / duration

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const p = await Notification.requestPermission()
      setPermission(p)
    }
  }, [])

  const handleComplete = useCallback(() => {
    if (notifiedRef.current) return
    notifiedRef.current = true
    playChime()
    if (mode === 'focus') onFocusComplete()
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification('focusflow', {
          body:
            mode === 'focus'
              ? 'session done — a flower bloomed.'
              : 'rest over. back to the garden.',
          tag: 'focusflow-timer',
        })
      } catch {
        /* ignore */
      }
    }
    setShowComplete(true)
  }, [mode, onFocusComplete])

  // Tick effect: compute remaining time from absolute endTime so the timer
  // stays accurate even when the tab is in the background (browsers throttle
  // setInterval in inactive tabs, but Date.now() is always correct).
  useEffect(() => {
    if (!running || endTime === null) return

    const tick = () => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
      setTimeLeft(remaining)
      if (remaining === 0) {
        setRunning(false)
        setEndTime(null)
        handleComplete()
      }
    }

    tick()
    const id = window.setInterval(tick, 250)

    // Also recompute the moment the tab becomes visible again.
    const onVisibility = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [running, endTime, handleComplete])

  const switchMode = (m: Mode) => {
    const next: Mode = mode === m && m !== 'focus' ? 'focus' : m
    setMode(next)
    setTimeLeft(DURATIONS[next])
    setRunning(false)
    setEndTime(null)
    notifiedRef.current = false
    setShowComplete(false)
  }

  const toggle = () => {
    if (running) {
      setRunning(false)
      setEndTime(null)
      setShowComplete(false)
      notifiedRef.current = false
      return
    }

    const startFrom = timeLeft === 0 ? duration : timeLeft
    if (timeLeft === 0) setTimeLeft(duration)

    if ('Notification' in window && Notification.permission === 'default') {
      requestPermission()
    }

    setEndTime(Date.now() + startFrom * 1000)
    setRunning(true)
    notifiedRef.current = false
    setShowComplete(false)
  }

  const reset = () => {
    setTimeLeft(duration)
    setRunning(false)
    setEndTime(null)
    notifiedRef.current = false
    setShowComplete(false)
  }

  const format = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  // Ring math (compact 160px ring)
  const RING_RADIUS = 70
  const RING_STROKE = 5
  const RING_CIRC = 2 * Math.PI * RING_RADIUS
  const ringOffset = RING_CIRC * (1 - progress)

  return (
    <section className="card p-4 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-2 shrink-0">
        <div className="flex items-center gap-2">
          <IconCloud />
          <h2 className="caption text-ink">focus time</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="btn-icon"
            aria-label="info"
            title="info"
            style={{ width: 28, height: 28 }}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M7 5.5 L7 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="7" cy="3.8" r="0.7" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            className="btn-icon"
            aria-label="sound"
            title="chime sound"
            style={{ width: 28, height: 28 }}
          >
            <IconMusic />
          </button>
        </div>
      </div>
      <div className="dotted-line mb-3 shrink-0" />

      {/* Ring + island */}
      <div className="relative flex flex-col items-center flex-1 min-h-0 justify-center">
        {/* Sparkles */}
        <div className="absolute left-0 top-0 sparkle-pulse">
          <Sparkle scale={1.3} />
        </div>
        <div
          className="absolute right-1 top-6 sparkle-pulse"
          style={{ animationDelay: '0.6s' }}
        >
          <Sparkle scale={1.1} />
        </div>
        <div
          className="absolute right-4 sparkle-pulse"
          style={{ bottom: 70, animationDelay: '1.2s' }}
        >
          <Sparkle scale={1} />
        </div>

        {/* Ring */}
        <div className="relative" style={{ width: 170, height: 170 }}>
          <svg
            width="170"
            height="170"
            viewBox="0 0 170 170"
            aria-hidden="true"
            style={{ overflow: 'visible' }}
          >
            <circle
              cx="85"
              cy="85"
              r={RING_RADIUS}
              fill="var(--color-card-tint)"
              stroke="var(--color-sky-soft)"
              strokeWidth={RING_STROKE * 1.8}
            />
            <circle
              cx="85"
              cy="85"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--color-card-border)"
              strokeWidth={RING_STROKE}
            />
            <motion.circle
              cx="85"
              cy="85"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth={RING_STROKE + 1}
              strokeLinecap="round"
              strokeDasharray={RING_CIRC}
              strokeDashoffset={ringOffset}
              animate={{ strokeDashoffset: ringOffset }}
              transition={{ duration: 0.6, ease: 'linear' }}
              transform="rotate(-90 85 85)"
            />
          </svg>

          {/* Star at top */}
          <div
            className="absolute float-bob"
            style={{ left: '50%', top: -8, transform: 'translateX(-50%)' }}
          >
            <Star scale={1.4} />
          </div>

          {/* Time + label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div
              className="numeral tabular leading-none"
              style={{ fontSize: '2.5rem' }}
              aria-live="polite"
              aria-atomic="true"
            >
              {format(timeLeft)}
            </div>
            <p className="text-ink-soft text-xs font-body font-semibold mt-1.5 lower tracking-wide">
              {LABELS[mode]}
            </p>
          </div>
        </div>

        {/* Floating island with bunny */}
        <div
          className="relative flex flex-col items-center"
          style={{ marginTop: -20, zIndex: 1 }}
        >
          <div className="relative">
            <FloatingIsland scale={1.6} width={64} />
            <div
              className="absolute float-bob"
              style={{ left: '50%', top: -22, transform: 'translateX(-50%)' }}
            >
              <Bunny scale={1.3} />
            </div>
          </div>
        </div>
      </div>

      {/* Start + reset */}
      <div className="mt-2 flex items-center justify-center gap-2 shrink-0">
        <button onClick={toggle} className="btn-primary" style={{ padding: '8px 24px' }}>
          {running
            ? 'pause'
            : timeLeft === 0
              ? 'again'
              : timeLeft < duration
                ? 'resume'
                : 'start'}
        </button>
        <button
          onClick={reset}
          className="btn-icon"
          aria-label="reset"
          title="reset"
          style={{ width: 34, height: 34 }}
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8 A 5 5 0 1 0 5.5 3.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M3 2 L3 6 L7 6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </button>
      </div>

      {/* Break cards row */}
      <div className="mt-3 grid grid-cols-2 gap-2 shrink-0">
        <button
          onClick={() => switchMode('short')}
          className="card-soft px-2.5 py-2 flex items-center gap-2 hover:border-primary transition-colors text-left"
          style={
            mode === 'short'
              ? { borderColor: 'var(--color-primary)', background: 'var(--color-primary-soft)' }
              : undefined
          }
        >
          <Teacup scale={1.1} />
          <div className="min-w-0">
            <p className="font-display font-bold text-[0.85rem] text-ink lower leading-tight truncate">
              short break
            </p>
            <p className="text-ink-soft text-[0.7rem] font-body font-semibold tabular lower leading-tight">
              5 min
            </p>
          </div>
        </button>
        <button
          onClick={() => switchMode('long')}
          className="card-soft px-2.5 py-2 flex items-center gap-2 hover:border-primary transition-colors text-left"
          style={
            mode === 'long'
              ? { borderColor: 'var(--color-primary)', background: 'var(--color-primary-soft)' }
              : undefined
          }
        >
          <Rainbow scale={1.1} />
          <div className="min-w-0">
            <p className="font-display font-bold text-[0.85rem] text-ink lower leading-tight truncate">
              long break
            </p>
            <p className="text-ink-soft text-[0.7rem] font-body font-semibold tabular lower leading-tight">
              15 min
            </p>
          </div>
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between shrink-0">
        <p className="caption text-ink-faint" style={{ fontSize: '0.58rem' }}>
          today{' '}
          <span className="font-display font-bold text-ink text-xs normal-case tracking-normal ml-0.5">
            {todaySessions}
          </span>{' '}
          bloomed
        </p>
        {permission !== 'granted' && (
          <button
            onClick={requestPermission}
            className="btn-ghost text-[0.7rem]"
            style={{ padding: '2px 4px' }}
          >
            enable bell
          </button>
        )}
      </div>

      <AnimatePresence>
        {showComplete && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 card-mint px-3 py-2 flex items-center gap-2 shrink-0"
          >
            <p className="font-display font-semibold text-ink text-xs lower leading-tight flex-1">
              {mode === 'focus' ? 'a flower bloomed.' : 'rest over. ready?'}
            </p>
            <button
              onClick={() =>
                switchMode(mode === 'focus' ? 'short' : 'focus')
              }
              className="btn-soft text-[0.7rem]"
              style={{ padding: '4px 10px' }}
            >
              {mode === 'focus' ? 'short rest' : 'back to focus'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
