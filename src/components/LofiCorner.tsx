import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { IconMusic, IconHeart, WindowScene } from './pixels'

interface Playlist {
  name: string
  artist: string
  id: string
}

const PRESETS: Playlist[] = [
  { name: 'Cloudy Day', artist: 'Lofi Girl', id: '0vvXsWCC9xrXsKd4FyS8kM' },
  { name: 'Deep Focus', artist: 'Spotify', id: '37i9dQZF1DWZeKCadgRdKQ' },
  { name: 'Peaceful Piano', artist: 'Spotify', id: '37i9dQZF1DX4sWSpwq3LiO' },
  { name: 'Jazz Vibes', artist: 'Spotify', id: '37i9dQZF1DX0SM0LYsmbMT' },
]

function extractSpotifyId(url: string): { type: string; id: string } | null {
  const m = url.match(/spotify\.com\/(playlist|album|track)\/([a-zA-Z0-9]+)/)
  return m ? { type: m[1], id: m[2] } : null
}

export function LofiCorner() {
  const [current, setCurrent] = useState<Playlist | null>(PRESETS[0])
  const [embedType, setEmbedType] = useState<string>('playlist')
  const [customUrl, setCustomUrl] = useState('')
  const [showCustom, setShowCustom] = useState(false)
  const [showPicker, setShowPicker] = useState(false)

  const submitCustom = () => {
    const e = extractSpotifyId(customUrl)
    if (!e) return
    setEmbedType(e.type)
    setCurrent({ name: 'Custom Playlist', artist: 'You', id: e.id })
    setShowCustom(false)
    setCustomUrl('')
    setShowPicker(false)
  }

  const pickPreset = (p: Playlist) => {
    setEmbedType('playlist')
    setCurrent(p)
    setShowPicker(false)
  }

  return (
    <section className="card p-4 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-2 shrink-0">
        <div className="flex items-center gap-2">
          <IconMusic />
          <h2 className="caption text-ink">lofi corner</h2>
        </div>
        <button
          type="button"
          className="btn-icon"
          aria-label="favorite"
          title="favorite"
          style={{ width: 28, height: 28 }}
        >
          <IconHeart scale={0.8} />
        </button>
      </div>
      <div className="dotted-line mb-3 shrink-0" />

      {/* Pixel window scene */}
      <div
        className="rounded-xl overflow-hidden border-[1.5px] mb-3 shrink-0"
        style={{
          borderColor: 'var(--color-card-border)',
          height: 120,
        }}
      >
        <WindowScene />
      </div>

      {/* Track title */}
      <div className="flex items-start justify-between gap-2 mb-2 shrink-0">
        <div className="min-w-0">
          <p className="font-display font-bold text-sm text-ink leading-tight truncate">
            {current ? `${current.name} — lofi hip hop` : 'pick a playlist'}
          </p>
          <p className="text-ink-soft text-xs font-body font-medium truncate lower">
            {current ? current.artist : 'and start your session'}
          </p>
        </div>
        <button
          onClick={() => setShowPicker((s) => !s)}
          className="btn-ghost text-[0.7rem] shrink-0"
          style={{ padding: '2px 4px' }}
        >
          {showPicker ? 'close' : 'change'}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showPicker && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden shrink-0"
          >
            <div className="flex flex-wrap gap-1.5 mb-2 pt-1">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => pickPreset(p)}
                  className={
                    current?.id === p.id ? 'chip chip-active' : 'chip'
                  }
                  style={{ padding: '3px 9px', fontSize: '0.72rem' }}
                >
                  {p.name.toLowerCase()}
                </button>
              ))}
            </div>
            {!showCustom ? (
              <button
                onClick={() => setShowCustom(true)}
                className="btn-ghost text-[0.7rem]"
                style={{ padding: '2px 4px' }}
              >
                + paste a spotify link
              </button>
            ) : (
              <div className="flex flex-col gap-1.5 mb-1">
                <input
                  type="text"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submitCustom()}
                  placeholder="https://open.spotify.com/playlist/…"
                  className="field-soft text-xs"
                  style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                  autoFocus
                />
                <div className="flex gap-1.5 justify-end">
                  <button
                    onClick={() => {
                      setShowCustom(false)
                      setCustomUrl('')
                    }}
                    className="btn-ghost text-[0.7rem]"
                    style={{ padding: '2px 4px' }}
                  >
                    cancel
                  </button>
                  <button
                    onClick={submitCustom}
                    className="btn-soft text-[0.7rem]"
                    style={{ padding: '4px 10px' }}
                  >
                    play
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Functional Spotify embed */}
      {current && (
        <div
          className="overflow-hidden border-[1.5px] rounded-lg mt-auto shrink-0"
          style={{
            borderColor: 'var(--color-card-border)',
            background: 'var(--color-card-tint)',
          }}
        >
          <iframe
            title="spotify embed"
            src={`https://open.spotify.com/embed/${embedType}/${current.id}?utm_source=generator&theme=0`}
            width="100%"
            height="80"
            style={{ border: 'none', display: 'block' }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            loading="lazy"
          />
        </div>
      )}
    </section>
  )
}
