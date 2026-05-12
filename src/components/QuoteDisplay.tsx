import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

interface Quote {
  text: string
  author: string
}

const QUOTES: Quote[] = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "It's not that I'm so smart, it's just that I stay with problems longer.", author: "Albert Einstein" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Robin Sharma" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Your limitation—it's only your imagination.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
]

export function QuoteDisplay() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoRotate, setIsAutoRotate] = useState(true)

  const currentQuote = QUOTES[currentIndex]

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % QUOTES.length)
  }

  const prevQuote = () => {
    setCurrentIndex((prev) => (prev - 1 + QUOTES.length) % QUOTES.length)
  }

  useEffect(() => {
    if (!isAutoRotate) return
    const interval = setInterval(nextQuote, 10000)
    return () => clearInterval(interval)
  }, [isAutoRotate])

  return (
    <div className="glass-card p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute -top-20 -left-20 w-40 h-40 rounded-full bg-violet blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-amber blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.span
              className="text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              ✨
            </motion.span>
            <h2 className="font-display text-xl font-semibold text-text-bright">Daily Inspiration</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsAutoRotate(!isAutoRotate)}
            className={`p-2 rounded-lg transition-colors ${
              isAutoRotate
                ? 'bg-violet/20 text-violet-light'
                : 'bg-surface text-text-muted hover:text-text-bright'
            }`}
            title={isAutoRotate ? 'Auto-rotate on' : 'Auto-rotate off'}
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-[100px] flex flex-col justify-center"
          >
            <blockquote className="text-lg md:text-xl text-text-bright font-display leading-relaxed mb-3 italic">
              "{currentQuote.text}"
            </blockquote>
            <cite className="text-text-muted text-sm not-italic flex items-center gap-2">
              <span className="w-8 h-px bg-violet/50" />
              {currentQuote.author}
            </cite>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-1.5">
            {QUOTES.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex
                    ? 'bg-violet w-6'
                    : 'bg-surface hover:bg-border'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevQuote}
              className="p-2 rounded-lg bg-surface hover:bg-card-hover text-text-muted hover:text-text-bright transition-colors"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextQuote}
              className="p-2 rounded-lg bg-surface hover:bg-card-hover text-text-muted hover:text-text-bright transition-colors"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
