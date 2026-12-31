import { useState } from 'react'
import { Gamepad2, Heart, Play, Radio, Star } from 'lucide-react'
import { useAudio } from '../context/AudioContext.jsx'
import GallerySection from '../features/gallery/GallerySection.jsx'
import RecapConsoleModal from '../features/recap/RecapConsoleModal.jsx'
import SpecialDatesSection from '../features/special/SpecialDatesSection.jsx'

export default function SectionShells() {
  const [recapOpen, setRecapOpen] = useState(false)
  const { currentTrack, isPlaying } = useAudio()

  return (
    <div className="divide-y divide-border-subtle border-t border-border-subtle">
      {/* 1. Tanggal Spesial */}
      <SpecialDatesSection />

      {/* 2. Galeri Momen */}
      <GallerySection />

      {/* 3. Kilas Balik 2026 */}
      <section
        id="kilas-balik"
        aria-labelledby="kilas-balik-heading"
        className="scroll-mt-20 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[58ch]">
            <h2 id="kilas-balik-heading" className="type-h2">
              Kilas Balik 2026
            </h2>
            <p className="type-body mt-2 text-ink-secondary">
              Mini-game interaktif bergaya buku cerita ilustrasi hangat yang
              menghadirkan 9 layar perjalanan bersama OCIL &amp; UNGIL.
            </p>
          </div>

          <div className="recap-scope mt-8">
            <div className="rounded-xl border-2 border-console-ink bg-console-shell p-4 shadow-[0_10px_0_0_var(--console-shell-edge)] sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Illustrated Console Screen Preview */}
                <div className="lg:col-span-8">
                  <div className="relative overflow-hidden rounded-lg border-2 border-console-ink bg-console-screen p-5 text-overlay-text sm:p-7">
                    {/* Subtle geometric starlight dots (non-pixel, zero neon) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 right-8 h-1.5 w-1.5 rounded-full bg-console-gold/80"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-14 right-20 h-1 w-1 rounded-full bg-console-paper/60"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-12 left-10 h-1.5 w-1.5 rounded-full bg-console-rose/70"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-console-paper/15 pb-3">
                      <span className="font-mono text-xs tracking-wider text-console-gold">
                        OCIL &amp; UNGIL · LV. SOULBOUND
                      </span>
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-1.5 text-console-rose"
                      >
                        <Heart className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <Heart className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <Star
                          className="h-3.5 w-3.5 text-console-gold"
                          strokeWidth={1.75}
                        />
                      </div>
                    </div>

                    <div className="py-7 sm:py-9">
                      <h3 className="font-serif text-2xl font-medium tracking-tight text-console-paper sm:text-3xl">
                        How We Became Us — 2026
                      </h3>
                      <p className="mt-2 font-mono text-xs text-console-paper/80">
                        [Rentang Waktu 1 Tahun] · 9 Layar Cerita Interaktif
                      </p>
                      <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-console-paper/85">
                        Jelajahi Player Stats, Main Story, Co-op Missions,
                        Secret Data, hingga Love Letters Radio dalam satu konsol
                        scrapbook interaktif.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-console-paper/15 pt-3 font-mono text-xs text-console-paper/75">
                      <span className="inline-flex items-center gap-1.5">
                        <Radio
                          className="h-3.5 w-3.5 text-console-gold"
                          strokeWidth={1.75}
                        />
                        <span>{currentTrack?.title || '[Judul Lagu 1]'}</span>
                      </span>
                      <span>{isPlaying ? 'RADIO AKTIF' : '9 LAYAR SIAP'}</span>
                    </div>
                  </div>
                </div>

                {/* Tactile Console Controls & Launch Action */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                  <div className="space-y-3 text-console-ink">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wide">
                      <Gamepad2 className="h-4 w-4" strokeWidth={1.75} />
                      <span>COZY ILLUSTRATED CONSOLE</span>
                    </div>
                    <p className="text-sm leading-relaxed text-console-ink/90">
                      Buka konsol penuh berisi animasi karakter OCIL &amp;
                      UNGIL, misi tersimpan di peramban, arsip rahasia, dan
                      Love Letters Radio.
                    </p>
                  </div>

                  {/* Tactile Decorative Console Indicators */}
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between border-y border-console-ink/20 py-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-8 w-8 rounded-full border-2 border-console-ink bg-console-paper" />
                      <span className="h-3 w-12 rounded-full border-2 border-console-ink bg-console-shell-edge" />
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-console-ink bg-console-gold font-mono text-xs font-semibold text-console-ink">
                        A
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-console-ink bg-console-paper font-mono text-xs font-semibold text-console-ink">
                        B
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRecapOpen(true)}
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-console-ink bg-console-gold px-5 py-3 text-sm font-semibold text-console-ink shadow-[0_4px_0_0_var(--console-shell-edge)] transition-colors hover:bg-[#E4B86E]"
                  >
                    <Play className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Mulai Kilas Balik 2026</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecapConsoleModal
        isOpen={recapOpen}
        onClose={() => setRecapOpen(false)}
      />
    </div>
  )
}
