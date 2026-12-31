import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  Music2,
  Pause,
  Play,
  Radio,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useAudio } from '../../../context/AudioContext.jsx'

const VISUALIZER_BARS = [
  { id: 'b1', min: 18, peak: 52, duration: 0.72 },
  { id: 'b2', min: 22, peak: 84, duration: 0.58 },
  { id: 'b3', min: 16, peak: 66, duration: 0.8 },
  { id: 'b4', min: 26, peak: 94, duration: 0.64 },
  { id: 'b5', min: 20, peak: 72, duration: 0.76 },
  { id: 'b6', min: 28, peak: 100, duration: 0.62 },
  { id: 'b7', min: 18, peak: 78, duration: 0.82 },
  { id: 'b8', min: 24, peak: 88, duration: 0.68 },
  { id: 'b9', min: 16, peak: 60, duration: 0.74 },
  { id: 'b10', min: 22, peak: 82, duration: 0.6 },
  { id: 'b11', min: 18, peak: 54, duration: 0.78 },
  { id: 'b12', min: 16, peak: 46, duration: 0.7 },
]

export default function SoundtrackScreen({ onBack }) {
  const prefersReducedMotion = useReducedMotion()
  const {
    tracks = [],
    currentTrackIndex = 0,
    currentTrack,
    isPlaying,
    isMuted,
    mode,
    togglePlay,
    toggleMute,
    selectTrack,
    nextTrack,
    prevTrack,
  } = useAudio()

  const activeBars = isPlaying && !isMuted && !prefersReducedMotion
  const modeLabel = mode === 'mp3' ? 'MP3' : 'Melodi Hangat'

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      {/* Radio Title Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-paper/15 pb-3">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-console-gold">
            <Radio className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>LOVE LETTERS RADIO</span>
          </p>
          <h3 className="mt-0.5 font-serif text-xl font-medium text-console-paper sm:text-2xl">
            The Sound of Us
          </h3>
        </div>

        <span className="rounded-full border border-console-paper/25 bg-console-paper/10 px-3 py-1 font-mono text-xs text-console-paper">
          Mode: {modeLabel}
        </span>
      </div>

      {/* Main Radio Deck + Playlist */}
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Cozy Warm Illustrated Radio Player */}
        <div className="flex flex-col justify-between rounded-xl border-2 border-console-ink bg-console-paper p-5 text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.35)] lg:col-span-6">
          {/* Illustrated Radio Dial & Visualizer */}
          <div>
            <div className="rounded-lg border-2 border-console-ink bg-[#2A2330] p-4 text-console-paper">
              <div className="flex items-center justify-between font-mono text-[11px] text-console-paper/80 tabular-nums">
                <span>FM 20.26</span>
                <span className="text-console-gold">
                  {isPlaying
                    ? isMuted
                      ? 'DIPUTAR · BISU'
                      : 'SIARAN LANGSUNG'
                    : 'SIAGA'}
                </span>
              </div>

              {/* Visualizer Bars */}
              <div
                aria-hidden="true"
                className="mt-4 flex h-16 items-end justify-between gap-1.5 rounded-sm border border-console-paper/15 bg-[#1F1A26] px-3 py-2"
              >
                {VISUALIZER_BARS.map((bar, idx) => (
                  <motion.span
                    key={bar.id}
                    initial={false}
                    animate={
                      activeBars
                        ? {
                            height: [
                              `${bar.min}%`,
                              `${bar.peak}%`,
                              `${Math.round((bar.min + bar.peak) / 2)}%`,
                              `${bar.min}%`,
                            ],
                          }
                        : { height: `${bar.min}%` }
                    }
                    transition={
                      activeBars
                        ? {
                            duration: bar.duration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: (idx % 4) * 0.08,
                          }
                        : { duration: 0.25 }
                    }
                    className={`w-full rounded-full ${
                      idx % 3 === 0 ? 'bg-console-shell' : 'bg-console-gold'
                    }`}
                  />
                ))}
              </div>

              {/* Decorative Frequency Scale */}
              <div
                aria-hidden="true"
                className="mt-3 flex items-center justify-between border-t border-console-paper/15 pt-2 font-mono text-[10px] text-console-paper/65 tabular-nums"
              >
                <span>88</span>
                <span>92</span>
                <span>96</span>
                <span>102</span>
                <span>108</span>
              </div>
            </div>

            {/* Now Playing Metadata */}
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-console-ink/25 bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-console-ink">
                  {currentTrack?.mood || 'Warm Music Box'}
                </span>
                <span className="font-mono text-xs text-ink-secondary tabular-nums">
                  {currentTrack?.duration || '03:20'}
                </span>
              </div>
              <h4 className="mt-2 font-serif text-xl font-medium text-console-ink">
                {currentTrack?.title || '[Judul Lagu 1]'}
              </h4>
              <p className="text-sm text-ink-secondary">
                {currentTrack?.artist || '[Artis]'}
              </p>
            </div>
          </div>

          {/* Tactile Transport Controls (>= 44px) */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTrack}
                aria-label="Lagu sebelumnya"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-console-ink bg-surface text-console-ink transition-colors hover:bg-surface-hover"
              >
                <SkipBack className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-console-ink bg-console-gold px-5 py-2 text-sm font-semibold text-console-ink transition-colors hover:bg-[#E4B86E]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
              </button>

              <button
                type="button"
                onClick={nextTrack}
                aria-label="Lagu berikutnya"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-console-ink bg-surface text-console-ink transition-colors hover:bg-surface-hover"
              >
                <SkipForward className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
              aria-pressed={isMuted}
              className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-console-ink px-3.5 py-2 text-xs font-semibold transition-colors ${
                isMuted
                  ? 'bg-console-shell text-console-ink hover:bg-[#EAB6BE]'
                  : 'bg-surface text-console-ink hover:bg-surface-hover'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{isMuted ? 'Bisu' : 'Suara'}</span>
            </button>
          </div>
        </div>

        {/* Clickable Track Playlist */}
        <div className="flex flex-col rounded-xl border-2 border-console-ink bg-console-paper p-4 text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.35)] sm:p-5 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <h4 className="font-serif text-lg font-medium text-console-ink">
              Daftar Putar Kenangan
            </h4>
            <span className="font-mono text-xs text-ink-secondary tabular-nums">
              {tracks.length} trek
            </span>
          </div>

          <ul className="mt-3 space-y-2">
            {tracks.map((track, index) => {
              const isSelected = index === currentTrackIndex
              const trackNum = String(index + 1).padStart(2, '0')
              return (
                <li key={track.id || trackNum}>
                  <button
                    type="button"
                    onClick={() => selectTrack(index)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border-2 px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-console-ink bg-console-shell/65 text-console-ink'
                        : 'border-border-subtle bg-canvas text-console-ink hover:border-console-ink/50 hover:bg-surface'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-console-ink/25 bg-console-paper font-mono text-xs font-semibold text-console-ink tabular-nums">
                        {isSelected && isPlaying ? (
                          <Music2 className="h-3.5 w-3.5 text-accent-hover" strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          trackNum
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-console-ink">
                          {track.title}
                        </p>
                        <p
                          className={`truncate text-xs ${
                            isSelected ? 'text-[#4D4138]' : 'text-ink-secondary'
                          }`}
                        >
                          {track.artist} · {track.mood}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="block font-mono text-xs text-console-ink tabular-nums">
                        {track.duration}
                      </span>
                      {isSelected && (
                        <span className="font-mono text-[11px] font-semibold text-[#7A2F3D]">
                          {isPlaying ? 'Diputar' : 'Dipilih'}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-console-paper/15 pt-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-console-paper/30 bg-transparent px-4 py-2 text-sm font-medium text-console-paper transition-colors hover:bg-console-paper/10"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Kembali ke Hub</span>
        </button>

        <span className="font-mono text-xs text-console-paper/75">
          Tersinkron dengan pemutar musik header
        </span>
      </div>
    </div>
  )
}
