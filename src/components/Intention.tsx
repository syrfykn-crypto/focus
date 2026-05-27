import { useState, useEffect } from 'react'

const KEY = 'focusflow.intention'

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

interface Stored {
  date: string
  text: string
}

export function Intention() {
  const [text, setText] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (!raw) return
      const stored = JSON.parse(raw) as Stored
      if (stored.date === todayKey()) {
        setText(stored.text)
      }
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ date: todayKey(), text }))
  }, [text])

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-1">
        <span className="caption text-ink-soft">intention</span>
        <svg
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 10 L4 9 L9 4 L8 3 L3 8 Z M9 4 L10.5 2.5 L9.5 1.5 L8 3 Z"
            fill="var(--color-ink-faint)"
          />
        </svg>
      </div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="a single sentence of intent…"
        maxLength={140}
        spellCheck={false}
        className="field-underline text-sm font-body font-medium"
        style={{ padding: '4px 2px' }}
      />
    </div>
  )
}
