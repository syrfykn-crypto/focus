import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Intention } from './Intention'
import { GlyphCloudPending, GlyphCloudDone, IconStar } from './pixels'

interface Task {
  id: string
  text: string
  done: boolean
}

const KEY = 'focusflow.tasks'
const DATE_KEY = 'focusflow.tasks.date'

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function TodayPlan() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [draft, setDraft] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const savedDate = localStorage.getItem(DATE_KEY)
      const raw = localStorage.getItem(KEY)
      if (savedDate === todayKey() && raw) {
        setTasks(JSON.parse(raw) as Task[])
      } else {
        setTasks([
          { id: 'seed-1', text: 'plant something', done: true },
          { id: 'seed-2', text: 'open today’s notes', done: true },
          { id: 'seed-3', text: 'one small thing', done: false },
        ])
      }
    } catch {
      /* ignore */
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    localStorage.setItem(KEY, JSON.stringify(tasks))
    localStorage.setItem(DATE_KEY, todayKey())
  }, [tasks, loaded])

  const add = () => {
    const trimmed = draft.trim()
    if (!trimmed) return
    setTasks((prev) => [
      ...prev,
      { id: `${Date.now()}`, text: trimmed, done: false },
    ])
    setDraft('')
    setShowAdd(false)
  }

  const toggle = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const remove = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const bloomed = tasks.filter((t) => t.done).length
  const pending = tasks.length - bloomed

  return (
    <section className="card p-4 flex flex-col h-full overflow-hidden">
      <div className="flex items-center gap-2 mb-2 shrink-0">
        <IconStar scale={0.95} />
        <h2 className="caption text-ink">today&rsquo;s plan</h2>
      </div>
      <div className="dotted-line mb-3 shrink-0" />

      <div className="mb-3 shrink-0">
        <Intention />
      </div>

      <div className="flex items-center justify-between mb-2 shrink-0">
        <span className="caption text-ink-soft">tasks</span>
        <button
          onClick={() => setShowAdd((s) => !s)}
          className="chip chip-active"
          aria-label="add task"
          style={{ padding: '3px 10px' }}
        >
          <span style={{ fontSize: '0.95rem', lineHeight: 1 }}>+</span>
          <span>add task</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden mb-2 shrink-0"
          >
            <div className="flex gap-1.5 items-stretch pt-1">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') add()
                  if (e.key === 'Escape') {
                    setShowAdd(false)
                    setDraft('')
                  }
                }}
                placeholder="name a small thing…"
                autoFocus
                maxLength={120}
                className="field-soft flex-1"
                style={{ padding: '6px 10px', fontSize: '0.85rem' }}
              />
              <button
                onClick={add}
                disabled={!draft.trim()}
                className="btn-ink"
                style={{ padding: '6px 14px', fontSize: '0.8rem' }}
              >
                add
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ul className="space-y-1.5 flex-1 min-h-0 overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin' }}>
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.li
              key={task.id}
              layout="position"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-colors ${
                task.done ? 'bg-sky-soft' : 'bg-card hover:bg-card-tint'
              }`}
              style={{
                border: '1.5px solid var(--color-card-border)',
              }}
            >
              <button
                onClick={() => toggle(task.id)}
                aria-label={task.done ? 'mark pending' : 'mark done'}
                className="shrink-0 flex items-center justify-center"
              >
                {task.done ? <GlyphCloudDone /> : <GlyphCloudPending />}
              </button>
              <span
                className={`flex-1 text-[0.88rem] font-body font-medium leading-snug ${
                  task.done
                    ? 'text-ink-faint line-through decoration-1.5 decoration-ink-faint'
                    : 'text-ink'
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => remove(task.id)}
                aria-label="remove"
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 text-ink-faint hover:text-pink-deep text-base leading-none w-5 h-5 flex items-center justify-center font-bold transition-opacity"
              >
                ×
              </button>
            </motion.li>
          ))}
        </AnimatePresence>

        {loaded && tasks.length === 0 && (
          <li className="text-center py-6 text-ink-faint font-body font-medium text-xs lower">
            the patch is bare. add a small thing above.
          </li>
        )}
      </ul>

      <div className="dotted-line mt-3 mb-2 shrink-0" />
      <div className="flex items-center gap-2 flex-wrap shrink-0">
        <Stat
          tone="mint"
          label="bloomed"
          value={bloomed}
          icon={
            <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
              <g fill="var(--color-pink)">
                <rect x="5" y="2" width="4" height="3" />
                <rect x="3" y="3" width="3" height="3" />
                <rect x="8" y="3" width="3" height="3" />
                <rect x="4" y="6" width="6" height="2" />
              </g>
              <g fill="var(--color-sun)">
                <rect x="6" y="4" width="2" height="2" />
              </g>
              <g fill="var(--color-mint-stem)">
                <rect x="6" y="8" width="2" height="4" />
              </g>
            </svg>
          }
        />
        <Stat
          tone="sky"
          label="pending"
          value={pending}
          icon={
            <svg width="12" height="9" viewBox="0 0 14 10" aria-hidden="true">
              <g fill="var(--color-cloud)">
                <rect x="3" y="1" width="6" height="2" />
                <rect x="2" y="2" width="8" height="4" />
                <rect x="1" y="3" width="11" height="3" />
              </g>
              <g fill="var(--color-cloud-edge)">
                <rect x="1" y="6" width="11" height="1" />
                <rect x="2" y="7" width="9" height="1" />
              </g>
            </svg>
          }
        />
      </div>
    </section>
  )
}

interface StatProps {
  label: string
  value: number
  tone: 'mint' | 'sky'
  icon: React.ReactNode
}

function Stat({ label, value, tone, icon }: StatProps) {
  const bg = tone === 'mint' ? 'card-mint' : 'card-soft'
  return (
    <div className={`${bg} px-2.5 py-1 flex items-center gap-1.5`}>
      {icon}
      <span className="font-display font-bold text-ink text-xs tabular">
        {value}
      </span>
      <span className="text-ink-soft text-[0.7rem] font-body font-semibold lower">
        {label}
      </span>
    </div>
  )
}
