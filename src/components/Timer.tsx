import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'

type TimerMode = 'focus' | 'shortBreak' | 'longBreak'

const TIMER_CONFIGS: Record<TimerMode, { duration: number; label: string; emoji: string; message: string }> = {
  focus: { duration: 25 * 60, label: 'Focus Session', emoji: '🎯', message: 'Great work! Time for a break.' },
  shortBreak: { duration: 5 * 60, label: 'Short Break', emoji: '☕', message: 'Break is over! Ready to focus?' },
  longBreak: { duration: 15 * 60, label: 'Long Break', emoji: '🌿', message: 'Long break done! Let\'s get back to work.' },
}

function playAlarmSound() {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

  const playTone = (frequency: number, startTime: number, duration: number) => {
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0, startTime)
    gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.05)
    gainNode.gain.linearRampToValueAtTime(0, startTime + duration)

    oscillator.start(startTime)
    oscillator.stop(startTime + duration)
  }

  const now = audioContext.currentTime
  playTone(880, now, 0.15)
  playTone(880, now + 0.2, 0.15)
  playTone(1100, now + 0.5, 0.3)
}

export function Timer() {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [timeLeft, setTimeLeft] = useState(TIMER_CONFIGS.focus.duration)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default')
  const [showCompletedModal, setShowCompletedModal] = useState(false)
  const hasNotifiedRef = useRef(false)

  const config = TIMER_CONFIGS[mode]

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission)
    }
  }, [])

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      setNotificationPermission(permission)
    }
  }

  const sendNotification = useCallback((title: string, body: string) => {
    playAlarmSound()

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '🎯',
        badge: '🎯',
        tag: 'focusflow-timer',
        requireInteraction: true,
      })
    }

    setShowCompletedModal(true)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((config.duration - timeLeft) / config.duration) * 100

  const handleModeChange = useCallback((newMode: TimerMode) => {
    setMode(newMode)
    setTimeLeft(TIMER_CONFIGS[newMode].duration)
    setIsRunning(false)
    hasNotifiedRef.current = false
    setShowCompletedModal(false)
  }, [])

  const toggleTimer = () => {
    if (!isRunning && notificationPermission === 'default') {
      requestNotificationPermission()
    }
    setIsRunning(!isRunning)
    hasNotifiedRef.current = false
  }

  const resetTimer = () => {
    setTimeLeft(config.duration)
    setIsRunning(false)
    hasNotifiedRef.current = false
    setShowCompletedModal(false)
  }

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          if (!hasNotifiedRef.current) {
            hasNotifiedRef.current = true
            if (mode === 'focus') {
              setSessions((s) => s + 1)
            }
            sendNotification(
              `${config.emoji} ${config.label} Complete!`,
              config.message
            )
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, mode, config, sendNotification])

  const modeButtons: { mode: TimerMode; label: string }[] = [
    { mode: 'focus', label: 'Focus' },
    { mode: 'shortBreak', label: 'Short Break' },
    { mode: 'longBreak', label: 'Long Break' },
  ]

  return (
    <div className="glass-card p-6 flex flex-col relative">
      <AnimatePresence>
        {showCompletedModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-midnight/90 backdrop-blur-sm rounded-[20px] flex flex-col items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="text-6xl mb-4"
            >
              {mode === 'focus' ? '🎉' : '⏰'}
            </motion.div>
            <h3 className="font-display text-xl font-semibold text-text-bright mb-2">
              {config.label} Complete!
            </h3>
            <p className="text-text-muted text-center mb-6">{config.message}</p>
            <div className="flex gap-3">
              {mode === 'focus' ? (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleModeChange('shortBreak')}
                    className="btn-primary"
                  >
                    Short Break
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleModeChange('longBreak')}
                    className="btn-secondary"
                  >
                    Long Break
                  </motion.button>
                </>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleModeChange('focus')}
                  className="btn-primary"
                >
                  Start Focusing
                </motion.button>
              )}
            </div>
            <button
              onClick={() => setShowCompletedModal(false)}
              className="mt-4 text-text-muted text-sm hover:text-text-bright transition-colors"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">{config.emoji}</span>
        <h2 className="font-display text-xl font-semibold text-text-bright">Time Blocking</h2>
        <div className="ml-auto flex items-center gap-2">
          {notificationPermission !== 'granted' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={requestNotificationPermission}
              className="p-2 rounded-lg bg-amber/20 text-amber hover:bg-amber/30 transition-colors"
              title="Enable notifications"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </motion.button>
          )}
          {notificationPermission === 'granted' && (
            <span className="p-2 text-emerald" title="Notifications enabled">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-surface rounded-xl mb-6">
        {modeButtons.map(({ mode: m, label }) => (
          <motion.button
            key={m}
            onClick={() => handleModeChange(m)}
            className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
              mode === m
                ? 'bg-violet text-white shadow-lg shadow-violet-glow'
                : 'text-text-muted hover:text-text-bright'
            }`}
            whileHover={{ scale: mode === m ? 1 : 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {label}
          </motion.button>
        ))}
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center py-4">
        <div className="relative w-52 h-52 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 208 208">
            <circle
              cx="104"
              cy="104"
              r="96"
              fill="none"
              stroke="var(--color-surface)"
              strokeWidth="6"
            />
            <motion.circle
              cx="104"
              cy="104"
              r="96"
              fill="none"
              stroke={mode === 'focus' ? 'var(--color-amber)' : 'var(--color-emerald)'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={603}
              initial={{ strokeDashoffset: 603 }}
              animate={{ strokeDashoffset: 603 - (progress / 100) * 603 }}
              transition={{ duration: 0.5 }}
              style={{
                filter: `drop-shadow(0 0 10px ${mode === 'focus' ? 'var(--color-amber-glow)' : 'rgba(16, 185, 129, 0.3)'})`
              }}
            />
          </svg>

          <div className="relative z-10 text-center">
            <motion.div
              key={timeLeft}
              initial={{ scale: 1.02, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`timer-display ${mode === 'focus' ? 'focus' : 'break'}`}
            >
              {formatTime(timeLeft)}
            </motion.div>
            <p className="text-text-muted text-sm mt-1">{config.label}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-center mt-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTimer}
          className="btn-primary flex items-center gap-2 min-w-[120px] justify-center"
        >
          {isRunning ? (
            <>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
              Pause
            </>
          ) : (
            <>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5.14v14.72a1 1 0 001.5.86l11.58-7.36a1 1 0 000-1.72L9.5 4.28a1 1 0 00-1.5.86z" />
              </svg>
              Start
            </>
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetTimer}
          className="btn-secondary flex items-center gap-2"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset
        </motion.button>
      </div>

      <div className="mt-6 pt-4 border-t border-border text-center">
        <p className="text-text-muted text-sm">
          Completed sessions: <span className="text-violet-light font-semibold">{sessions}</span>
        </p>
      </div>
    </div>
  )
}
