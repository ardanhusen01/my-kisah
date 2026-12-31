import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BookOpen, Heart, Sparkles } from 'lucide-react'

const TWILIGHT_STARS = [
  { id: 's1', cx: 88, cy: 48, r: 2.2, opacity: 0.85, delay: 0 },
  { id: 's2', cx: 210, cy: 32, r: 1.6, opacity: 0.65, delay: 0.5 },
  { id: 's3', cx: 340, cy: 62, r: 1.8, opacity: 0.7, delay: 1.1 },
  { id: 's4', cx: 490, cy: 28, r: 2.4, opacity: 0.9, delay: 0.3 },
  { id: 's5', cx: 615, cy: 56, r: 1.5, opacity: 0.65, delay: 0.9 },
  { id: 's6', cx: 718, cy: 38, r: 2.1, opacity: 0.8, delay: 1.4 },
  { id: 's7', cx: 145, cy: 112, r: 1.4, opacity: 0.55, delay: 0.7 },
  { id: 's8', cx: 660, cy: 118, r: 1.6, opacity: 0.6, delay: 1.2 },
]

export default function TitleScreen({ data, onStart }) {
  const prefersReducedMotion = useReducedMotion()

  const title = data?.title ?? 'How We Became Us'
  const year = data?.year ?? '2026'
  const subtitle = data?.subtitle ?? '[Rentang Waktu 1 Tahun]'
  const ocilAvatar = data?.players?.ocil?.avatar ?? './assets/chars/ocil.webp'
  const ungilAvatar = data?.players?.ungil?.avatar ?? './assets/chars/ungil.webp'

  return (
    <div className="relative flex min-h-[470px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-console-screen px-4 py-7 text-[#F7F2EA] sm:min-h-[520px] sm:px-8 sm:py-9">
      {/* Warm twilight starlit & storybook cloud backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 22%, rgba(229, 183, 105, 0.16) 0%, rgba(214, 109, 126, 0.08) 38%, rgba(42, 35, 48, 0) 72%)',
          }}
        />

        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Crescent moon */}
          <path
            d="M684 52a22 22 0 1 0 21 29 17 17 0 1 1-21-29Z"
            fill="#E5B769"
            opacity="0.72"
          />

          {/* Soft starlight dots */}
          {TWILIGHT_STARS.map((star) =>
            prefersReducedMotion ? (
              <circle
                key={star.id}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#FAF6F0"
                opacity={star.opacity}
              />
            ) : (
              <motion.circle
                key={star.id}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#FAF6F0"
                initial={{ opacity: star.opacity * 0.45 }}
                animate={{
                  opacity: [star.opacity * 0.45, star.opacity, star.opacity * 0.45],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: star.delay,
                }}
              />
            ),
          )}

          {/* Soft drifting clouds */}
          <motion.g
            initial={false}
            animate={prefersReducedMotion ? undefined : { x: [0, 14, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.16"
          >
            <path
              d="M54 174c0-14 12-25 27-25 4-15 19-26 36-26 19 0 34 12 37 28 13 2 23 12 23 23 0 13-11 23-25 23H78c-13 0-24-10-24-23Z"
              fill="#FAF6F0"
            />
          </motion.g>
          <motion.g
            initial={false}
            animate={prefersReducedMotion ? undefined : { x: [0, -14, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.14"
          >
            <path
              d="M604 190c0-12 10-22 23-22 4-13 17-22 32-22 17 0 30 11 33 25 11 1 20 10 20 19 0 11-10 20-22 20h-65c-12 0-21-9-21-20Z"
              fill="#F2C6CC"
            />
          </motion.g>

          {/* Soft illustrated evening meadow horizon */}
          <path
            d="M0 432 Q200 398 400 416 T800 412 L800 500 L0 500 Z"
            fill="#362D3F"
            opacity="0.92"
          />
          <path
            d="M0 456 Q220 434 430 448 T800 444 L800 500 L0 500 Z"
            fill="#231D29"
            opacity="0.72"
          />
        </svg>
      </div>

      {/* Top Editorial Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[#FAF6F0] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
          {title}
        </h2>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 font-mono text-xs tracking-wide text-[#E3D9CC] sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B769]/40 bg-[#FAF6F0]/10 px-2.5 py-0.5 text-[#E5B769] tabular-nums">
            <Sparkles className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>{year}</span>
          </span>
          <span aria-hidden="true" className="text-[#E3D9CC]/50">
            ·
          </span>
          <span>{subtitle}</span>
        </div>
      </motion.div>

      {/* Center Stage: OCIL (left) & UNGIL (right) */}
      <div className="relative z-10 my-5 grid w-full max-w-[600px] grid-cols-2 items-end gap-4 sm:my-6 sm:gap-10">
        {/* OCIL */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
            transition={{
              duration: 3.1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex items-end justify-center"
          >
            <img
              src={ocilAvatar}
              alt="Ilustrasi karakter OCIL"
              className="h-36 w-auto max-w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.36)] sm:h-48"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="mt-1 h-2 w-20 rounded-full bg-[#19131E]/55 blur-[1px] sm:w-24"
          />
          <span className="mt-2 rounded-full border border-[#F2C6CC]/35 bg-[#FAF6F0]/10 px-3 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#F7F2EA]">
            OCIL
          </span>
        </motion.div>

        {/* Floating warm heart bridge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2C6CC]/35 bg-[#352C3D]/90 text-console-rose shadow-sm"
          >
            <Heart
              className="h-4 w-4 fill-console-rose text-console-rose"
              strokeWidth={1.75}
            />
          </motion.div>
        </div>

        {/* UNGIL */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
            transition={{
              duration: 3.1,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.55,
            }}
            className="relative flex items-end justify-center"
          >
            <img
              src={ungilAvatar}
              alt="Ilustrasi karakter UNGIL"
              className="h-36 w-auto max-w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.36)] sm:h-48"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="mt-1 h-2 w-20 rounded-full bg-[#19131E]/55 blur-[1px] sm:w-24"
          />
          <span className="mt-2 rounded-full border border-[#E5B769]/35 bg-[#FAF6F0]/10 px-3 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#F7F2EA]">
            UNGIL
          </span>
        </motion.div>
      </div>

      {/* Bottom Prominent Tactile CTA */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center gap-2.5"
      >
        <button
          type="button"
          onClick={onStart}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 border-console-ink bg-[#E5B769] px-7 py-3 text-sm font-bold tracking-wider text-console-ink shadow-[0_4px_0_0_#9B7332] transition-all hover:-translate-y-0.5 hover:bg-[#ECC47E] active:translate-y-0.5 active:shadow-[0_1px_0_0_#9B7332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] sm:px-8 sm:text-base"
        >
          <BookOpen className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>START LORE</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <p className="text-xs text-[#E3D9CC]">
          Tekan untuk membuka bab perjalanan satu tahun kita
        </p>
      </motion.div>
    </div>
  )
}
