import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Disc3,
  ExternalLink,
  Film,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trees,
} from 'lucide-react'
import { useAudio } from '../../../context/AudioContext.jsx'
import {
  getDriveVideoPreviewUrl,
  getDriveViewUrl,
} from '../../../utils/driveMedia.js'
import DriveImage from '../../gallery/DriveImage.jsx'

const STEP_META = [
  { id: 'opening', label: 'Pembuka' },
  { id: 'forest', label: 'Hutan Malam' },
  { id: 'vinyl', label: 'Piringan Hitam' },
  { id: 'timeline-1', label: 'Timeline I' },
  { id: 'timeline-2', label: 'Timeline II' },
  { id: 'replay', label: 'Replay Memory' },
]

function NightForestIllustration({ heartPulseKey, prefersReducedMotion }) {
  return (
    <div className="relative overflow-hidden rounded-lg border-2 border-console-ink bg-[#1E1928] px-4 pt-6 pb-5 sm:px-6 sm:pt-8">
      {/* Illustrated Night Sky & Soft Pine Silhouettes (Non-Pixel SVG) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 250"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D1827" />
            <stop offset="65%" stopColor="#2B2336" />
            <stop offset="100%" stopColor="#352B3F" />
          </linearGradient>
        </defs>
        <rect width="640" height="250" fill="url(#forestSky)" />

        {/* Warm crescent moon */}
        <circle cx="520" cy="48" r="22" fill="#F5DFB0" opacity="0.92" />
        <circle cx="529" cy="43" r="19" fill="#1F1A2A" />

        {/* Soft geometric starlight */}
        <circle cx="72" cy="36" r="2" fill="#FAF6F0" opacity="0.8" />
        <circle cx="148" cy="54" r="1.5" fill="#D9A85B" opacity="0.9" />
        <circle cx="242" cy="28" r="2.2" fill="#FAF6F0" opacity="0.7" />
        <circle cx="334" cy="46" r="1.8" fill="#F2C6CC" opacity="0.85" />
        <circle cx="420" cy="32" r="2" fill="#D9A85B" opacity="0.8" />
        <circle cx="590" cy="70" r="1.6" fill="#FAF6F0" opacity="0.75" />

        {/* Distant rolling hill */}
        <path
          d="M0 198 Q160 155 320 184 T640 176 L640 250 L0 250 Z"
          fill="#251F30"
        />

        {/* Soft rounded illustrated pine silhouettes */}
        <g fill="#2C2538" opacity="0.95">
          <path d="M36 205 L54 134 L72 205 Z" />
          <path d="M68 208 L90 120 L112 208 Z" />
          <path d="M118 206 L136 144 L154 206 Z" />
          <path d="M274 204 L292 146 L310 204 Z" />
          <path d="M312 206 L334 132 L356 206 Z" />
          <path d="M482 208 L502 138 L522 208 Z" />
          <path d="M530 208 L554 118 L578 208 Z" />
          <path d="M574 208 L594 142 L614 208 Z" />
        </g>

        {/* Foreground warm forest path */}
        <path
          d="M0 212 Q180 198 320 208 T640 204 L640 250 L0 250 Z"
          fill="#372D41"
        />
        <line
          x1="48"
          y1="224"
          x2="592"
          y2="224"
          stroke="#F2C6CC"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
      </svg>

      {/* Stage Content: UNGIL (left) -> Rose Heart -> OCIL (right) */}
      <div className="relative z-10 flex min-h-[210px] items-end justify-between gap-2 pt-8 sm:min-h-[236px] sm:gap-4">
        {/* UNGIL on Left */}
        <motion.div
          key={`ungil-${heartPulseKey}`}
          initial={prefersReducedMotion ? false : { x: 0, rotate: 0 }}
          animate={
            prefersReducedMotion
              ? { x: 0 }
              : { x: [0, 8, 0], rotate: [0, 3, 0] }
          }
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="flex flex-col items-center"
        >
          <img
            src="./assets/chars/ungil.webp"
            alt="UNGIL di sisi kiri hutan malam"
            className="h-28 w-auto object-contain drop-shadow-[0_6px_12px_rgba(14,10,18,0.45)] sm:h-36"
          />
          <span className="mt-1.5 rounded-full border border-console-paper/25 bg-[#2A2330]/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-console-paper">
            UNGIL
          </span>
        </motion.div>

        {/* Heart Path Track */}
        <div className="relative mb-12 flex flex-1 items-center justify-center px-1 sm:mb-16 sm:px-3">
          <div
            aria-hidden="true"
            className="h-0.5 w-full rounded-full bg-console-paper/20"
          />
          <motion.div
            key={`heart-${heartPulseKey}`}
            initial={
              prefersReducedMotion
                ? { left: '50%', x: '-50%', scale: 1 }
                : { left: '8%', x: '-50%', scale: 0.78, opacity: 0.7 }
            }
            animate={
              prefersReducedMotion
                ? { left: '50%', x: '-50%', scale: 1, opacity: 1 }
                : {
                    left: ['8%', '52%', '88%'],
                    x: '-50%',
                    y: [0, -14, -2],
                    scale: [0.85, 1.16, 1],
                    opacity: [0.85, 1, 1],
                  }
            }
            transition={{
              duration: 1.5,
              type: 'tween',
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-1/2 -translate-y-1/2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-console-ink bg-console-shell text-[#9E3E4F] shadow-[0_4px_12px_rgba(18,12,20,0.45)]">
              <Heart
                className="h-5 w-5 fill-[#D66D7E] text-[#9E3E4F]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>

        {/* OCIL on Right */}
        <motion.div
          key={`ocil-${heartPulseKey}`}
          initial={prefersReducedMotion ? false : { y: 0, scale: 1 }}
          animate={
            prefersReducedMotion
              ? { y: 0 }
              : { y: [0, 0, -6, 0], scale: [1, 1, 1.04, 1] }
          }
          transition={{ duration: 1.65, times: [0, 0.75, 0.88, 1] }}
          className="flex flex-col items-center"
        >
          <img
            src="./assets/chars/ocil.webp"
            alt="OCIL di sisi kanan hutan malam menerima hati"
            className="h-28 w-auto object-contain drop-shadow-[0_6px_12px_rgba(14,10,18,0.45)] sm:h-36"
          />
          <span className="mt-1.5 rounded-full border border-console-paper/25 bg-[#2A2330]/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-console-shell">
            OCIL
          </span>
        </motion.div>
      </div>
    </div>
  )
}

export default function StoryScreen({ story, onBack, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const { isPlaying, togglePlay, currentTrack, mode } = useAudio()
  const [step, setStep] = useState(0)
  const [heartPulseKey, setHeartPulseKey] = useState(0)

  const totalSteps = STEP_META.length
  const stepLabel = String(step + 1).padStart(2, '0')
  const totalLabel = String(totalSteps).padStart(2, '0')
  const currentMeta = STEP_META[step]

  const timelinePage =
    step === 3
      ? story?.timelinePages?.[0]
      : step === 4
        ? story?.timelinePages?.[1]
        : null

  const featuredVideo = story?.featuredVideo
  const videoPreviewUrl = getDriveVideoPreviewUrl(featuredVideo?.fileId)
  const videoViewUrl = getDriveViewUrl(featuredVideo?.fileId)

  const goPrev = () => setStep((prev) => Math.max(0, prev - 1))
  const goNext = () => setStep((prev) => Math.min(totalSteps - 1, prev + 1))

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      {/* Chapter Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-console-paper/15 pb-3">
        <div>
          <p className="font-mono text-xs tracking-wider text-console-gold tabular-nums">
            MAIN STORY · BAB {stepLabel} / {totalLabel}
          </p>
          <h3 className="mt-0.5 font-serif text-xl font-medium text-console-paper sm:text-2xl">
            {currentMeta.label}
          </h3>
        </div>

        {/* Progress Dots */}
        <nav aria-label="Langkah cerita" className="flex items-center gap-0.5">
          {STEP_META.map((item, idx) => {
            const isActive = idx === step
            const isVisited = idx < step
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(idx)}
                aria-label={`Langkah ${idx + 1}: ${item.label}`}
                aria-current={isActive ? 'step' : undefined}
                className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-1 transition-colors hover:bg-console-paper/10"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-6 bg-console-gold'
                      : isVisited
                        ? 'w-2.5 bg-console-shell'
                        : 'w-2.5 bg-console-paper/30'
                  }`}
                />
              </button>
            )
          })}
        </nav>
      </div>

      {/* Step Content */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="h-full"
          >
            {/* Step 0: Warm Opening Card */}
            {step === 0 && (
              <div className="mx-auto flex max-w-[540px] flex-col items-center rounded-xl border-2 border-console-ink bg-console-paper p-6 text-center text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.35)] sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-console-ink bg-console-shell text-console-ink">
                  <BookOpen className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h4 className="mt-4 font-serif text-2xl font-medium text-console-ink">
                  {story?.warningTitle || 'Sebelum Memulai Cerita'}
                </h4>
                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {story?.warningText ||
                    '[Peringatan Singkat — Siapkan hati yang hangat sebelum menelusuri perjalanan satu tahun kita.]'}
                </p>
                <button
                  type="button"
                  onClick={goNext}
                  className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-console-ink bg-console-gold px-6 py-2.5 text-sm font-semibold text-console-ink transition-colors hover:bg-[#E4B86E]"
                >
                  <span>Lanjutkan</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Step 1: Cozy Illustrated Night Forest */}
            {step === 1 && (
              <div className="space-y-4">
                <NightForestIllustration
                  heartPulseKey={heartPulseKey}
                  prefersReducedMotion={prefersReducedMotion}
                />

                <div className="flex flex-col items-start justify-between gap-3 rounded-lg border-2 border-console-ink bg-console-paper p-4 text-console-ink sm:flex-row sm:items-center sm:p-5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink-secondary">
                      <Trees className="h-3.5 w-3.5 text-accent-hover" strokeWidth={1.75} aria-hidden="true" />
                      <span>ADEGAN HUTAN MALAM</span>
                    </div>
                    <p className="max-w-[52ch] text-sm leading-relaxed text-console-ink">
                      {story?.forestCaption ||
                        '[Cerita Singkat — Malam ketika langkah kecil mulai berjalan searah.]'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHeartPulseKey((prev) => prev + 1)}
                    className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-console-ink bg-console-shell px-4 py-2 text-sm font-semibold text-console-ink transition-colors hover:bg-[#EAB6BE]"
                  >
                    {heartPulseKey > 0 ? (
                      <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Heart className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{heartPulseKey > 0 ? 'Kirim Hati Lagi' : 'Kirim Hati'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Spinning Warm Vinyl Record Player */}
            {step === 2 && (
              <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-12">
                {/* Turntable */}
                <div className="flex flex-col items-center rounded-xl border-2 border-console-ink bg-[#342B3E] p-5 md:col-span-5">
                  <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                    {/* Vinyl Disc */}
                    <div
                      className="relative flex h-40 w-40 items-center justify-center rounded-full border-2 border-console-ink bg-[#1E1A22] shadow-[0_8px_18px_rgba(12,9,16,0.45)] sm:h-44 sm:w-44 animate-spin"
                      style={{
                        animationDuration: '14s',
                        animationPlayState:
                          isPlaying && !prefersReducedMotion ? 'running' : 'paused',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-3 rounded-full border border-console-paper/12"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-6 rounded-full border border-console-paper/10"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-9 rounded-full border border-console-paper/12"
                      />
                      {/* Blush & Gold Center Label */}
                      <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-console-ink bg-console-shell text-center">
                        <span className="font-mono text-[9px] font-semibold tracking-wider text-console-ink">
                          MY KISAH
                        </span>
                        <span className="mt-1 h-2.5 w-2.5 rounded-full border border-console-ink bg-console-paper" />
                      </div>
                    </div>

                    {/* Illustrated Tonearm */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-2 right-1 h-24 w-2 origin-top rounded-full border border-console-ink bg-console-gold transition-transform duration-500 ${
                        isPlaying ? 'rotate-[22deg]' : 'rotate-[4deg]'
                      }`}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-console-ink bg-console-gold px-5 py-2 text-sm font-semibold text-console-ink transition-colors hover:bg-[#E4B86E]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Play className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      )}
                      <span>{isPlaying ? 'Jeda Piringan' : 'Putar Piringan'}</span>
                    </button>
                  </div>
                  <p className="mt-2 font-mono text-xs text-console-paper/80">
                    {currentTrack?.title || '[Judul Lagu 1]'} ·{' '}
                    {mode === 'mp3' ? 'MP3' : 'Melodi Hangat'}
                  </p>
                </div>

                {/* Editorial Italic Lyrics Card */}
                <div className="rounded-xl border-2 border-console-ink bg-console-paper p-5 text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.3)] sm:p-6 md:col-span-7">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink-secondary">
                    <Disc3 className="h-4 w-4 text-accent-hover" strokeWidth={1.75} aria-hidden="true" />
                    <span>CATATAN LIRIK</span>
                  </div>
                  <h4 className="mt-2 font-serif text-xl font-medium text-console-ink sm:text-2xl">
                    {story?.vinylTitle || '[Judul Lagu Kenangan]'}
                  </h4>
                  <div className="mt-4 space-y-2.5 border-l-2 border-console-shell-edge pl-4">
                    {(story?.vinylLyrics || []).map((line, index) => (
                      <p
                        key={`${line}-${index}`}
                        className="font-serif text-base italic leading-relaxed text-console-ink/90 sm:text-lg"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 & Step 4: Timeline Page 1 & Page 2 */}
            {(step === 3 || step === 4) && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-lg font-medium text-console-paper sm:text-xl">
                    {timelinePage?.pageTitle ||
                      (step === 3 ? 'Bab I — Awal & Eksplorasi' : 'Bab II — Tumbuh & Hari Spesial')}
                  </h4>
                  <span className="rounded-full border border-console-paper/25 bg-console-paper/10 px-3 py-1 font-mono text-xs text-console-gold tabular-nums">
                    Halaman {step === 3 ? '01' : '02'} / 02
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(timelinePage?.items || []).map((item, idx) => (
                    <article
                      key={`${item.fileId || item.title}-${idx}`}
                      className="flex flex-col overflow-hidden rounded-lg border-2 border-console-ink bg-console-paper p-2.5 text-console-ink shadow-[0_5px_0_0_rgba(18,14,22,0.3)]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-border-subtle bg-surface">
                        <DriveImage
                          fileId={item.fileId}
                          width={640}
                          alt={item.title || 'Kenangan Timeline'}
                          placeholderLabel={item.title || 'Arsip Foto Drive'}
                        />
                      </div>
                      <div className="mt-3 flex flex-1 flex-col justify-between gap-1 px-0.5 pb-1">
                        <div>
                          <p className="font-mono text-[11px] text-ink-secondary tabular-nums">
                            {item.date || '[Tanggal]'}
                          </p>
                          <h5 className="mt-0.5 font-serif text-base font-medium leading-snug text-console-ink">
                            {item.title}
                          </h5>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {item.caption || '[Cerita Singkat]'}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: REPLAY MEMORY + Lace-Bordered Featured Video */}
            {step === 5 && (
              <div className="space-y-4">
                {/* Highlight Header */}
                <div className="flex flex-col justify-between gap-3 rounded-lg border border-console-paper/20 bg-[#342B3E] p-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-console-gold">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      <span>{story?.replayHeadline || 'REPLAY MEMORY'}</span>
                    </div>
                    <p className="mt-1 max-w-[54ch] text-sm text-console-paper/90">
                      {story?.replayText ||
                        '[Cerita Singkat — Setiap momen kecil layak diputar ulang.]'}
                    </p>
                  </div>

                  {/* Mini Audio Control */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-console-paper/30 bg-console-screen px-4 py-2 text-xs font-semibold text-console-paper transition-colors hover:bg-console-paper/10"
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5 text-console-gold" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5 text-console-gold" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{isPlaying ? 'Jeda Musik Latar' : 'Putar Musik Latar'}</span>
                  </button>
                </div>

                {/* Lace-Bordered Featured Memory Video Frame */}
                <div className="relative rounded-xl border-2 border-console-ink bg-console-paper p-3 text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.35)] sm:p-4">
                  {/* Soft Scalloped Lace Inner Frame */}
                  <div className="rounded-lg border-2 border-dashed border-console-shell-edge p-2.5 sm:p-3.5">
                    <div className="overflow-hidden rounded-md border border-console-ink/25 bg-[#1D1826]">
                      {videoPreviewUrl ? (
                        <div className="aspect-video w-full">
                          <iframe
                            src={videoPreviewUrl}
                            title={featuredVideo?.albumTitle || 'Video Kenangan Pilihan'}
                            allow="autoplay; fullscreen"
                            loading="lazy"
                            className="h-full w-full border-0"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 text-console-paper/80">
                          <Film className="h-7 w-7 text-console-gold" strokeWidth={1.75} aria-hidden="true" />
                          <span className="font-mono text-xs">Pratinjau Video Belum Tersedia</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-mono text-xs text-ink-secondary tabular-nums">
                          {featuredVideo?.date || '[Tanggal]'}
                        </p>
                        <h4 className="font-serif text-lg font-medium text-console-ink">
                          {featuredVideo?.albumTitle || 'Video Kenangan'}
                        </h4>
                        <p className="text-xs leading-relaxed text-ink-secondary">
                          {featuredVideo?.caption || '[Cerita Singkat]'}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {videoViewUrl && (
                          <a
                            href={videoViewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-sm border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-console-ink transition-colors hover:bg-surface-hover"
                          >
                            <span>Buka di Drive</span>
                            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={onComplete}
                          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-console-ink bg-console-gold px-4 py-2 text-sm font-semibold text-console-ink transition-colors hover:bg-[#E4B86E]"
                        >
                          <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          <span>Selesai Bab Cerita</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Prev / Next & Back Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-console-paper/15 pt-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-console-paper/30 bg-transparent px-4 py-2 text-sm font-medium text-console-paper transition-colors hover:bg-console-paper/10"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Kembali ke Hub</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={step === 0}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-console-paper/30 bg-console-paper/10 px-4 py-2 text-sm font-medium text-console-paper transition-colors hover:bg-console-paper/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          {step < totalSteps - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border-2 border-console-ink bg-console-gold px-4 py-2 text-sm font-semibold text-console-ink transition-colors hover:bg-[#E4B86E]"
            >
              <span>Berikutnya</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border-2 border-console-ink bg-console-shell px-4 py-2 text-sm font-semibold text-console-ink transition-colors hover:bg-[#EAB6BE]"
            >
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Selesai</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
