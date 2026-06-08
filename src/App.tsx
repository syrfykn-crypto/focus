import { useState, useEffect, useCallback } from 'react'
import { motion } from 'motion/react'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { TodayPlan } from './components/TodayPlan'
import { Timer } from './components/Timer'
import { LofiCorner } from './components/LofiCorner'
import { QuoteBanner } from './components/QuoteBanner'
import { GardenProgress } from './components/GardenProgress'
import { FocusStreak } from './components/FocusStreak'
import { MoodToday } from './components/MoodToday'
import { Weather } from './components/Weather'
import { PlaneBanner } from './components/PlaneBanner'
import { CloudMd, CloudSm, CloudLg } from './components/pixels'

const GARDEN_KEY = 'focusflow.garden'

function todayKey() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function loadGarden(): Record<string, number> {
  try {
    const raw = localStorage.getItem(GARDEN_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, number>
    }
    return {}
  } catch {
    return {}
  }
}

function totalSessions(garden: Record<string, number>): number {
  return Object.values(garden).reduce((a, b) => a + b, 0)
}

function DriftingClouds() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      <div
        className="drift drift-slow"
        style={{ top: '6%', opacity: 0.65 }}
      >
        <CloudLg scale={2.2} />
      </div>
      <div
        className="drift drift-mid"
        style={{ top: '24%', opacity: 0.5, animationDelay: '-30s' }}
      >
        <CloudMd scale={1.7} />
      </div>
      <div
        className="drift drift-fast"
        style={{ top: '48%', opacity: 0.45, animationDelay: '-15s' }}
      >
        <CloudSm scale={1.8} />
      </div>
      <div
        className="drift drift-mid"
        style={{ top: '72%', opacity: 0.45, animationDelay: '-60s' }}
      >
        <CloudMd scale={1.4} />
      </div>
      <div
        className="drift drift-slow"
        style={{ top: '88%', opacity: 0.5, animationDelay: '-80s' }}
      >
        <CloudLg scale={1.6} faded />
      </div>
    </div>
  )
}

function App() {
  const [garden, setGarden] = useState<Record<string, number>>(loadGarden)

  useEffect(() => {
    localStorage.setItem(GARDEN_KEY, JSON.stringify(garden))
  }, [garden])

  const addFocusSession = useCallback(() => {
    const k = todayKey()
    setGarden((prev) => ({ ...prev, [k]: (prev[k] ?? 0) + 1 }))
  }, [])

  const todaySessions = garden[todayKey()] ?? 0
  const total = totalSessions(garden)

  return (
    <div
      className="text-ink font-body relative w-full xl:h-screen xl:overflow-hidden min-h-screen"
      style={{
        background:
          'linear-gradient(to bottom, var(--color-sky-soft) 0%, var(--color-sky) 35%, var(--color-sky) 65%, var(--color-sky-soft) 100%)',
      }}
    >
      <DriftingClouds />

      <div
        className="w-full max-w-[1500px] mx-auto px-3 sm:px-4 lg:px-5 py-3 lg:py-4 relative xl:h-full xl:overflow-hidden"
        style={{ zIndex: 1 }}
      >
        <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 xl:h-full">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-[200px] xl:w-[210px] shrink-0 xl:h-full xl:overflow-y-auto"
          >
            <Sidebar totalSessions={total} />
          </motion.div>

          {/* Main column */}
          <div className="flex-1 min-w-0 flex flex-col gap-3 xl:h-full xl:overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              <Header userName="Rika" />
            </motion.div>

            {/* 3-column main grid — fills remaining height */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 xl:flex-1 xl:min-h-0">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="xl:min-h-0 xl:h-full"
              >
                <TodayPlan />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="xl:min-h-0 xl:h-full"
              >
                <Timer
                  onFocusComplete={addFocusSession}
                  todaySessions={todaySessions}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="md:col-span-2 xl:col-span-1 xl:min-h-0 xl:h-full"
              >
                <LofiCorner />
              </motion.div>
            </div>

            {/* Quote banner */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              <QuoteBanner />
            </motion.div>

            {/* 4-widget grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 shrink-0">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="xl:col-span-1"
              >
                <GardenProgress totalSessions={total} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <FocusStreak garden={garden} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              >
                <MoodToday />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
              >
                <Weather />
              </motion.div>
            </div>

            {/* Plane banner */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              <PlaneBanner />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
