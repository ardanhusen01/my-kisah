import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Images, RotateCcw, Sparkles } from 'lucide-react'

const GOLDEN_STARS = [
  { id: 'e1', cx: 64, cy: 40, r: 2.1, delay: 0 },
  { id: 'e2', cx: 146, cy: 26, r: 1.5, delay: 0.4 },
  { id: 'e3', cx: 240, cy: 52, r: 1.8, delay: 0.9 },
  { id: 'e4', cx: 368, cy: 30, r: 2.2, delay: 0.2 },
  { id: 'e5', cx: 458, cy: 54, r: 1.6, delay: 0.7 },
  { id: 'e6', cx: 540, cy: 34, r: 2.0, delay: 1.1 },
]

export default function EndingScreen({ data, onRestart, onExit }) {
  const prefersReducedMotion = useReducedMotion()

  const headline = data?.ending?.headline ?? 'end of CHAPTER'
  const subtitle =
    data?.ending?.subtitle ??
    '[Cerita Singkat — Sampai jumpa di bab berikutnya bersama OCIL & UNGIL.]'
  const year = data?.year ?? '2026'
  const ocilAvatar = data?.players?.ocil?.avatar ?? './assets/chars/ocil.webp'
  const ungilAvatar = data?.players?.ungil?.avatar ?? './assets/chars/ungil.webp'

  return (
    <div className="relative flex min-h-[470px] flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl bg-console-screen px-4 py-7 text-center text-[#F7F2EA] sm:min-h-[520px] sm:px-8 sm:py-8">
      {/* Large Warm Framed Illustration Stage */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative w-full max-w-[580px] overflow-hidden rounded-2xl border-2 border-[#E5B769]/55 bg-[#332A3C] p-5 sm:p-7"
      >
        {/* Inner storybook matte border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#FAF6F0]/15"
        />

        {/* Soft Golden Starlight Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 24%, rgba(229, 183, 105, 0.24) 0%, rgba(214, 109, 126, 0.08) 44%, rgba(42, 35, 48, 0) 76%)',
            }}
          />
          <svg
            viewBox="0 0 600 260"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            {/* Soft storybook arch halo */}
            <path
              d="M170 250 A130 130 0 0 1 430 250"
              fill="none"
              stroke="#E5B769"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              opacity="0.35"
            />
            {GOLDEN_STARS.map((star) =>
              prefersReducedMotion ? (
                <circle
                  key={star.id}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r}
                  fill="#E5B769"
                  opacity="0.85"
                />
              ) : (
                <motion.circle
                  key={star.id}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r}
                  fill="#E5B769"
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: [0.35, 0.95, 0.35] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: star.delay,
                  }}
                />
              ),
            )}
            <path
              d="M0 222 Q180 198 300 212 T600 208 L600 260 L0 260 Z"
              fill="#261F2D"
              opacity="0.82"
            />
          </svg>
        </div>

        {/* OCIL & UNGIL Standing Together */}
        <div className="relative z-10 flex flex-col items-center pt-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5B769]/40 bg-[#2A2330]/80 px-3 py-1 font-mono text-[11px] tracking-widest text-[#E5B769] tabular-nums">
            <Sparkles className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
            <span>MY KISAH · {year}</span>
          </span>

          <div className="mt-4 flex items-end justify-center gap-3 sm:gap-6">
            <motion.img
              src={ocilAvatar}
              alt="OCIL di akhir bab"
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-36 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.36)] sm:h-48"
            />

            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -6, 0], scale: [1, 1.1, 1] }
              }
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-14 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5B769]/45 bg-[#2A2330]/90 sm:mb-20"
            >
              <Heart
                className="h-4 w-4 fill-console-rose text-console-rose"
                strokeWidth={1.75}
              />
            </motion.div>

            <motion.img
              src={ungilAvatar}
              alt="UNGIL di akhir bab"
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.45,
              }}
              className="h-36 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.36)] sm:h-48"
            />
          </div>
        </div>
      </motion.div>

      {/* Editorial Serif Headline & Subtitle */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
        className="max-w-[50ch]"
      >
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[#FAF6F0] sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
          {headline}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#E3D9CC] sm:text-base">
          {subtitle}
        </p>
      </motion.div>

      {/* Two Clear >=44px CTAs */}
      <div className="flex w-full max-w-[520px] flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-console-ink bg-[#E5B769] px-5 py-2.5 text-xs font-bold tracking-wider text-console-ink shadow-[0_4px_0_0_#9B7332] transition-all hover:-translate-y-0.5 hover:bg-[#ECC47E] active:translate-y-0.5 active:shadow-[0_1px_0_0_#9B7332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] sm:text-sm"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>BACK TO WHERE IT STARTED</span>
        </button>

        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-console-ink bg-console-paper px-5 py-2.5 text-sm font-semibold text-console-ink shadow-[0_4px_0_0_rgba(18,13,22,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#F3ECE2] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B769]"
        >
          <Images className="h-4 w-4 text-[#9C513B]" strokeWidth={1.75} aria-hidden="true" />
          <span>Kembali ke Galeri</span>
        </button>
      </div>
    </div>
  )
}
