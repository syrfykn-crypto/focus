import { useState } from 'react'
import { motion } from 'motion/react'

interface Playlist {
  name: string
  id: string
  emoji: string
}

const PRESET_PLAYLISTS: Playlist[] = [
  { name: 'Lofi Beats', id: '0vvXsWCC9xrXsKd4FyS8kM', emoji: '🎧' },
  { name: 'Deep Focus', id: '37i9dQZF1DWZeKCadgRdKQ', emoji: '🧠' },
  { name: 'Peaceful Piano', id: '37i9dQZF1DX4sWSpwq3LiO', emoji: '🎹' },
  { name: 'Jazz Vibes', id: '37i9dQZF1DX0SM0LYsmbMT', emoji: '🎷' },
]

export function MusicPlayer() {
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(null)
  const [customUrl, setCustomUrl] = useState('')
  const [showCustomInput, setShowCustomInput] = useState(false)

  const extractSpotifyId = (url: string): { type: string; id: string } | null => {
    const patterns = [
      /spotify\.com\/playlist\/([a-zA-Z0-9]+)/,
      /spotify\.com\/album\/([a-zA-Z0-9]+)/,
      /spotify\.com\/track\/([a-zA-Z0-9]+)/,
    ]

    for (const pattern of patterns) {
      const match = url.match(pattern)
      if (match) {
        const type = url.includes('/playlist/') ? 'playlist' : url.includes('/album/') ? 'album' : 'track'
        return { type, id: match[1] }
      }
    }
    return null
  }

  const handleCustomSubmit = () => {
    const extracted = extractSpotifyId(customUrl)
    if (extracted) {
      setCurrentPlaylist({ name: 'Custom Playlist', id: extracted.id, emoji: '🎵' })
      setShowCustomInput(false)
      setCustomUrl('')
    }
  }

  const handleDisconnect = () => {
    setCurrentPlaylist(null)
  }

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎵</span>
          <h2 className="font-display text-xl font-semibold text-text-bright">Music</h2>
        </div>
        {currentPlaylist && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDisconnect}
            className="text-xs text-text-muted hover:text-rose transition-colors"
          >
            Disconnect
          </motion.button>
        )}
      </div>

      {!currentPlaylist ? (
        <div className="flex-1 flex flex-col">
          <p className="text-text-muted text-sm mb-4 text-center">Choose a playlist to start studying</p>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {PRESET_PLAYLISTS.map((playlist) => (
              <motion.button
                key={playlist.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentPlaylist(playlist)}
                className="p-3 rounded-xl bg-surface hover:bg-card-hover border border-border hover:border-violet transition-all text-left"
              >
                <span className="text-2xl mb-1 block">{playlist.emoji}</span>
                <span className="text-sm text-text-bright font-medium">{playlist.name}</span>
              </motion.button>
            ))}
          </div>

          <div className="border-t border-border pt-4 mt-auto">
            {!showCustomInput ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowCustomInput(true)}
                className="w-full p-3 rounded-xl bg-surface hover:bg-card-hover border border-dashed border-border hover:border-violet transition-all flex items-center justify-center gap-2 text-text-muted hover:text-text-bright"
              >
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                Paste Spotify link
              </motion.button>
            ) : (
              <div className="space-y-2">
                <input
                  type="text"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCustomSubmit()}
                  placeholder="https://open.spotify.com/playlist/..."
                  className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-sm text-text-bright placeholder:text-text-muted focus:outline-none focus:border-violet transition-colors"
                  autoFocus
                />
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowCustomInput(false)}
                    className="flex-1 py-2 rounded-lg bg-surface text-text-muted hover:text-text-bright transition-colors text-sm"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCustomSubmit}
                    className="flex-1 py-2 rounded-lg bg-violet text-white text-sm font-medium"
                  >
                    Play
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{currentPlaylist.emoji}</span>
            <span className="text-text-bright font-medium">{currentPlaylist.name}</span>
          </div>

          <div className="flex-1 rounded-xl overflow-hidden bg-surface min-h-[352px]">
            <iframe
              src={`https://open.spotify.com/embed/playlist/${currentPlaylist.id}?utm_source=generator&theme=0`}
              width="100%"
              height="100%"
              style={{ minHeight: '352px', border: 'none' }}
              allow="autoplay; clipboard-write; fullscreen; picture-in-picture"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              loading="lazy"
            />
          </div>

          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-text-muted text-xs text-center">
              💡 Tip: You need a Spotify account to play full songs
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
