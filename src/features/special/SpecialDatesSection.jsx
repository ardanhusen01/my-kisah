import { useMemo, useState } from 'react'
import { ArrowUpRight, Calendar, Film, Images, Sparkles } from 'lucide-react'
import { SPECIAL_DATES } from '../../data/specialDates.js'
import DriveImage from '../gallery/DriveImage.jsx'
import SpecialDateModal from './SpecialDateModal.jsx'

export default function SpecialDatesSection() {
  const [activeSpecialId, setActiveSpecialId] = useState(null)

  const activeSpecial = useMemo(
    () => SPECIAL_DATES.find((item) => item.id === activeSpecialId) ?? null,
    [activeSpecialId],
  )

  const totalCount = SPECIAL_DATES.length
  const totalFormatted = String(totalCount).padStart(2, '0')

  return (
    <section
      id="tanggal-spesial"
      aria-labelledby="tanggal-spesial-heading"
      className="scroll-mt-20 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header (No eyebrow/kicker above H2) */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[58ch]">
            <h2 id="tanggal-spesial-heading" className="type-h2">
              Tanggal Spesial
            </h2>
            <p className="type-body mt-2 text-ink-secondary">
              Momen paling berarti dalam perjalanan satu tahun — buka setiap
              tanggal untuk menikmati ruang cahaya interaktif dan sorotan
              fotonya.
            </p>
          </div>

          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-special-border bg-special-tint px-3.5 py-1.5 font-mono text-xs font-medium text-ink tabular-nums">
            <Sparkles
              className="h-3.5 w-3.5 text-accent-hover"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{totalFormatted} Momen</span>
          </div>
        </div>

        {/* Symmetric 2x2 Editorial Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SPECIAL_DATES.map((item, idx) => {
            const indexLabel = String(item.order ?? idx + 1).padStart(2, '0')
            const photoCount = Number(item.album?.photoCount) || 0
            const videoCount = Number(item.album?.videoCount) || 0

            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-lg border border-special-border bg-special-tint shadow-[0_12px_30px_-20px_rgba(43,36,30,0.28)] transition-colors duration-200 hover:border-special"
              >
                {/* Clean un-overlaid 16:10 cover photo */}
                <button
                  type="button"
                  onClick={() => setActiveSpecialId(item.id)}
                  aria-label={`Buka ruang spesial ${item.title}`}
                  className="group block w-full cursor-pointer overflow-hidden border-b border-special-border/80 bg-surface text-left focus-visible:outline-offset-[-2px]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <DriveImage
                      fileId={item.album?.coverId}
                      width={960}
                      alt={`${item.title} — sampul tanggal spesial`}
                      loading="lazy"
                      placeholderLabel={item.title}
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                {/* Below-frame editorial metadata & CTA */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-xs text-ink-secondary tabular-nums">
                      <span className="inline-flex items-center gap-1.5 font-medium text-accent-hover">
                        <Sparkles
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>
                          {indexLabel} / {totalFormatted}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                        <Calendar
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item.date || '[Tanggal]'}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl leading-snug font-medium tracking-tight text-ink">
                      {item.title}
                    </h3>

                    <p className="type-caption mt-1.5 text-ink-secondary">
                      {item.subtitle || '[Cerita Singkat]'}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-special-border/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-secondary tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Images
                          className="h-3.5 w-3.5 shrink-0 text-accent-hover"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{photoCount} Foto</span>
                      </span>

                      <span aria-hidden="true" className="text-border-strong">
                        ·
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <Film
                          className="h-3.5 w-3.5 shrink-0 text-accent-hover"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{videoCount} Video</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveSpecialId(item.id)}
                      className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-sm font-medium text-[#F7F2EA] transition-colors hover:bg-accent-hover sm:w-auto"
                    >
                      <span>Buka Ruang Spesial</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {activeSpecial && (
        <SpecialDateModal
          key={activeSpecial.id}
          specialDate={activeSpecial}
          totalCount={totalCount}
          onClose={() => setActiveSpecialId(null)}
        />
      )}
    </section>
  )
}
