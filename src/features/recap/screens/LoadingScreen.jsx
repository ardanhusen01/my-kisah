import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FastForward, Sparkles } from 'lucide-react'

const LOADING_DURATION_MS = 3200

function CozyWhitePuppy({ excited, reducedMotion }) {
  return (
    <svg
      viewBox="0 0 88 80"
      role="img"
      aria-label="Ilustrasi anjing putih kecil yang menunggu"
      className="h-16 w-auto drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)] sm:h-20"
    >
      {/* Floating warm heart when OCIL & UNGIL arrive */}
      <motion.path
        d="M44 15c-1.8-3.4-6.8-3.2-7.8 0.7-0.8 3.2 2.4 5.9 7.8 9.3 5.4-3.4 8.6-6.1 7.8-9.3-1-3.9-6-4.1-7.8-0.7Z"
        fill="#D66D7E"
        stroke="#2B241E"
        strokeWidth="1.4"
        initial={false}
        animate={
          excited
            ? reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -4, 0], scale: [1, 1.1, 1] }
            : { opacity: 0, y: 4 }
        }
        transition={{ duration: 1.2, repeat: excited && !reducedMotion ? Infinity : 0 }}
      />

      {/* Wagging fluffy tail */}
      <motion.path
        d="M65 53c7-3 12-9 10-15-1.5-4-7-2-9 3"
        fill="#FAF6F0"
        stroke="#2B241E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: '64px 52px' }}
        animate={
          reducedMotion
            ? undefined
            : { rotate: excited ? [-10, 14, -10] : [-5, 7, -5] }
        }
        transition={{
          duration: excited ? 0.45 : 0.9,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Cozy body */}
      <ellipse
        cx="50"
        cy="56"
        rx="18"
        ry="13"
        fill="#FAF6F0"
        stroke="#2B241E"
        strokeWidth="2.2"
      />

      {/* Little paws */}
      <ellipse
        cx="38"
        cy="67"
        rx="5.5"
        ry="4"
        fill="#FFFDF9"
        stroke="#2B241E"
        strokeWidth="2"
      />
      <ellipse
        cx="57"
        cy="67"
        rx="5.5"
        ry="4"
        fill="#FFFDF9"
        stroke="#2B241E"
        strokeWidth="2"
      />

      {/* Collar & tiny gold bell */}
      <path
        d="M31 48c4 4 12 4 17 0"
        fill="none"
        stroke="#D66D7E"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle
        cx="39.5"
        cy="52.5"
        r="3"
        fill="#D9A85B"
        stroke="#2B241E"
        strokeWidth="1.5"
      />

      {/* Back floppy ear */}
      <ellipse
        cx="25"
        cy="36"
        rx="6"
        ry="10"
        transform="rotate(18 25 36)"
        fill="#F3ECE2"
        stroke="#2B241E"
        strokeWidth="2.1"
      />

      {/* Fluffy head */}
      <circle
        cx="38"
        cy="36"
        r="14.5"
        fill="#FFFDF9"
        stroke="#2B241E"
        strokeWidth="2.2"
      />

      {/* Front floppy ear */}
      <ellipse
        cx="50"
        cy="37"
        rx="6"
        ry="10.5"
        transform="rotate(-14 50 37)"
        fill="#F3ECE2"
        stroke="#2B241E"
        strokeWidth="2.1"
      />

      {/* Soft blush cheeks */}
      <ellipse cx="29.5" cy="39.5" rx="3" ry="1.8" fill="#F2C6CC" opacity="0.9" />
      <ellipse cx="44" cy="39.5" rx="3" ry="1.8" fill="#F2C6CC" opacity="0.9" />

      {/* Warm eyes */}
      <circle cx="32.5" cy="35.5" r="2" fill="#2B241E" />
      <circle cx="41.5" cy="35.5" r="2" fill="#2B241E" />
      <circle cx="32" cy="34.8" r="0.65" fill="#FAF6F0" />
      <circle cx="41" cy="34.8" r="0.65" fill="#FAF6F0" />

      {/* Little nose & happy mouth */}
      <ellipse cx="36.8" cy="39" rx="2.2" ry="1.6" fill="#2B241E" />
      <path
        d="M34 42c1.2 1.5 2.4 1.5 2.8 0.3 0.5 1.2 1.8 1.2 2.9-0.3"
        fill="none"
        stroke="#2B241E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function getLoadingStatus(percent) {
  if (percent < 35) return 'Menyiapkan halaman cerita...'
  if (percent < 75) return 'Mengumpulkan kenangan 2026...'
  if (percent < 98) return 'Sebentar lagi sampai...'
  return 'Siap membuka bab utama!'
}

export default function LoadingScreen({ onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    completedRef.current = false
    let rafId = 0
    let doneTimerId = 0
    const startTime = performance.now()

    const tick = (now) => {
      if (completedRef.current) return
      const elapsed = now - startTime
      const next = Math.min(1, elapsed / LOADING_DURATION_MS)
      setProgress(next)

      if (next < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        doneTimerId = window.setTimeout(() => {
          if (!completedRef.current) {
            completedRef.current = true
            onCompleteRef.current?.()
          }
        }, 180)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(doneTimerId)
    }
  }, [])

  const handleSkip = () => {
    if (completedRef.current) return
    completedRef.current = true
    onCompleteRef.current?.()
  }

  const percent = Math.round(progress * 100)
  const bobOffset = prefersReducedMotion
    ? 0
    : Math.abs(Math.sin(progress * Math.PI * 12)) * -5
  const tiltAngle = prefersReducedMotion
    ? 0
    : Math.sin(progress * Math.PI * 12) * 2.4

  return (
    <div className="relative flex min-h-[470px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-console-screen px-4 py-8 text-[#F7F2EA] sm:min-h-[520px] sm:px-8 sm:py-10">
      {/* Subtle twilight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(217, 168, 91, 0.12) 0%, rgba(42, 35, 48, 0) 68%)',
        }}
      />

      {/* Top Narrative Label */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h2 className="font-serif text-2xl font-medium text-[#FAF6F0] sm:text-3xl">
          Melangkah Menuju 2026
        </h2>
        <p
          className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#E3D9CC]"
          aria-live="polite"
        >
          <Sparkles
            className="h-3.5 w-3.5 shrink-0 text-[#E5B769]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>{getLoadingStatus(percent)}</span>
        </p>
      </div>

      {/* Walking Track Scene */}
      <div className="relative z-10 my-6 w-full max-w-[580px]">
        <div className="relative flex h-36 items-end gap-2 rounded-2xl border border-[#FAF6F0]/15 bg-[#332A3C]/75 px-4 pt-6 pb-4 sm:h-44 sm:gap-3 sm:px-6">
          {/* Soft stepping path */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 bottom-4 left-5 h-1 rounded-full bg-[#FAF6F0]/12"
          />

          {/* Dedicated walking lane left of the puppy so characters stop cleanly before puppy */}
          <div className="relative h-full flex-1">
            <div
              className="absolute bottom-0 flex items-end gap-1 sm:gap-2"
              style={{
                left: `${progress * 100}%`,
                transform: `translateX(${-progress * 100}%) translateY(${bobOffset}px)`,
              }}
            >
              <img
                src="./assets/chars/ocil.webp"
                alt="OCIL berjalan"
                className="h-20 w-auto object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] sm:h-28"
                style={{ transform: `rotate(${tiltAngle}deg)` }}
              />
              <img
                src="./assets/chars/ungil.webp"
                alt="UNGIL berjalan"
                className="h-20 w-auto object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] sm:h-28"
                style={{ transform: `rotate(${-tiltAngle}deg)` }}
              />
            </div>
          </div>

          {/* Waiting Cozy White Puppy on the right */}
          <div className="shrink-0 self-end">
            <CozyWhitePuppy
              excited={percent >= 72}
              reducedMotion={Boolean(prefersReducedMotion)}
            />
          </div>
        </div>

        {/* Warm Gold Progress Bar */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between font-mono text-xs text-[#E3D9CC] tabular-nums">
            <span>OCIL &amp; UNGIL</span>
            <span className="font-semibold text-[#E5B769]">{percent}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Progres memuat cerita"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-3.5 w-full overflow-hidden rounded-full border border-[#FAF6F0]/25 bg-[#1D1723] p-0.5"
          >
            <div
              className="h-full rounded-full bg-console-gold transition-[width] duration-75 ease-linear"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Skip Action */}
      <div className="relative z-10">
        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FAF6F0]/30 bg-[#FAF6F0]/10 px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B769]"
        >
          <FastForward className="h-4 w-4 text-[#E5B769]" strokeWidth={1.75} aria-hidden="true" />
          <span>CLICK TO SKIP LOADING</span>
        </button>
      </div>
    </div>
  )
}
