import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, BookOpen, UserRound } from 'lucide-react'

const CHARACTERS = [
  {
    id: 'ocil',
    name: 'OCIL',
    src: './assets/chars/ocil.webp',
    alt: 'Ilustrasi karakter OCIL menyapa hangat',
    delay: 0,
  },
  {
    id: 'ungil',
    name: 'UNGIL',
    src: './assets/chars/ungil.webp',
    alt: 'Ilustrasi karakter UNGIL menyapa hangat',
    delay: 0.45,
  },
]

function CharacterFigure({ character, prefersReducedMotion }) {
  const [imgFailed, setImgFailed] = useState(false)

  const idleAnimation = prefersReducedMotion
    ? undefined
    : {
        y: [0, -5, 0],
        scaleY: [1, 1.012, 1],
      }

  const idleTransition = prefersReducedMotion
    ? undefined
    : {
        duration: 3.8,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: character.delay,
      }

  return (
    <figure className="flex flex-col items-center">
      <motion.div
        animate={idleAnimation}
        transition={idleTransition}
        className="relative flex h-56 w-full items-end justify-center sm:h-72 lg:h-80"
      >
        {imgFailed ? (
          <div
            role="img"
            aria-label={`Placeholder ilustrasi ${character.name}`}
            className="flex h-48 w-32 flex-col items-center justify-center gap-2 rounded-lg border border-border-strong bg-canvas text-ink-secondary sm:h-60 sm:w-40"
          >
            <UserRound className="h-9 w-9 text-accent" strokeWidth={1.75} />
            <span className="font-mono text-xs font-medium tracking-wider text-ink">
              {character.name}
            </span>
          </div>
        ) : (
          <img
            src={character.src}
            alt={character.alt}
            onError={() => setImgFailed(true)}
            loading="eager"
            decoding="async"
            className="max-h-full w-auto max-w-full object-contain object-bottom select-none"
          />
        )}
      </motion.div>

      <div
        aria-hidden="true"
        className="mt-1 h-2.5 w-24 rounded-full bg-ink/10 sm:w-28"
      />

      <figcaption className="mt-3 inline-flex items-center rounded-full border border-border-subtle bg-canvas px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-ink">
        {character.name}
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:px-8 lg:py-12"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h1 id="hero-heading" className="type-h1">
            My Kisah
          </h1>

          <p className="type-meta mt-3 tracking-wide text-ink-secondary">
            [Rentang Waktu 1 Tahun]
          </p>

          <p className="type-body mt-5 max-w-[52ch] text-ink-secondary">
            [Cerita Singkat] — Ruang arsip visual untuk menyimpan galeri momen
            pilihan, tanggal spesial, dan kilas balik perjalanan sepanjang satu
            tahun.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#galeri"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <span>Jelajahi Galeri</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href="#kilas-balik"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
            >
              <BookOpen className="h-4 w-4 text-accent" strokeWidth={1.75} />
              <span>Kilas Balik 2026</span>
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
            <div>
              <dt className="type-meta text-ink-secondary">Galeri</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
                35 Album
              </dd>
            </div>
            <div>
              <dt className="type-meta text-ink-secondary">Sorotan</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-ink">
                Tanggal Spesial
              </dd>
            </div>
            <div>
              <dt className="type-meta text-ink-secondary">Rekap</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
                2026 · 9 Layar
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-surface px-4 pt-8 pb-6 shadow-[0_14px_34px_-18px_rgba(43,36,30,0.18)] sm:px-8 sm:pt-10 sm:pb-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-16 border-b border-border-subtle"
            />

            <div className="relative mx-auto grid max-w-[440px] grid-cols-2 items-end gap-3 sm:gap-6">
              {CHARACTERS.map((character) => (
                <CharacterFigure
                  key={character.id}
                  character={character}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
