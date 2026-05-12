import { motion } from 'motion/react'
import { TaskList } from './components/TaskList'
import { Timer } from './components/Timer'
import { MusicPlayer } from './components/MusicPlayer'
import { QuoteDisplay } from './components/QuoteDisplay'

function App() {
  return (
    <div className="min-h-screen bg-midnight relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-violet/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber/5 blur-[100px]" />
      </div>

      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-border/50 backdrop-blur-sm bg-midnight/80 sticky top-0 z-50"
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className="text-3xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                🎯
              </motion.div>
              <h1 className="font-display text-2xl font-bold bg-gradient-to-r from-violet-light to-amber bg-clip-text text-transparent">
                FocusFlow
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-text-muted text-sm hidden sm:block">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-violet-light flex items-center justify-center text-white font-semibold shadow-lg shadow-violet-glow cursor-pointer"
              >
                R
              </motion.div>
            </div>
          </div>
        </motion.header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <QuoteDisplay />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1 lg:row-span-2"
            >
              <TaskList />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-1 lg:row-span-2"
            >
              <Timer />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-1 lg:row-span-2"
            >
              <MusicPlayer />
            </motion.div>
          </div>
        </main>

        <footer className="border-t border-border/30 mt-12 py-6 text-center text-text-muted text-sm">
          <p>Built with 💜 for focused studying</p>
        </footer>
      </div>
    </div>
  )
}

export default App
