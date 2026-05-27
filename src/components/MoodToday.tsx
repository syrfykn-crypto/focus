import { useState, useEffect } from 'react'
import { Cat, IconHeart } from './pixels'

const MOODS = [
  { key: 'motivated', label: 'motivated' },
  { key: 'calm', label: 'calm' },
  { key: 'curious', label: 'curious' },
  { key: 'tired', label: 'tired' },
  { key: 'joyful', label: 'joyful' },
] as const

type MoodKey = (typeof MOODS)[number]['key']

const KEY = 'focusflow.mood'

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function MoodToday() {
  const [mood, setMood] = useState<MoodKey>('motivated')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (!raw) return
      const stored = JSON.parse(raw) as { date: string; mood: MoodKey }
      if (stored.date === todayKey()) {
        setMood(stored.mood)
      }
    } catch {
      /* ignore */
    }
  }, [])

  const cycleMood = () => {
    const i = MOODS.findIndex((m) => m.key === mood)
    const next = MOODS[(i + 1) % MOODS.length].key
    setMood(next)
    localStorage.setItem(KEY, JSON.stringify({ date: todayKey(), mood: next }))
  }

  return (
    <section
      className="card-lavender p-3 h-full relative overflow-hidden"
      style={{
        borderRadius: 18,
        border: '2px solid var(--color-card-border)',
        boxShadow: '0 3px 0 0 var(--color-card-shadow)',
      }}
    >
      <h3 className="caption text-ink mb-2">mood today</h3>
      <div className="dotted-line mb-3" />

      <p className="text-ink-soft text-[0.7rem] font-body font-semibold lower mb-0.5">
        feeling
      </p>
      <p className="font-display font-bold text-ink text-base lower mb-2 flex items-center gap-1.5 leading-tight">
        {mood}!
        <span aria-hidden="true">
          <IconHeart scale={0.7} />
        </span>
      </p>

      <div className="flex items-end justify-between gap-2 mt-auto">
        <button
          onClick={cycleMood}
          aria-label="change mood"
          className="chip text-[0.7rem]"
          style={{ padding: '3px 9px' }}
        >
          change
        </button>
        <div className="float-bob">
          <Cat scale={1.6} />
        </div>
      </div>
    </section>
  )
}
