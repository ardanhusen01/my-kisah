import {
  Suspense,
  lazy,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUpRight,
  Calendar,
  Film,
  FolderOpen,
  Hand,
  Images,
  MapPin,
  Moon,
  Play,
  Sparkles,
  X,
} from 'lucide-react'
import Lightbox from '../../components/Lightbox.jsx'
import AlbumDetailModal from '../gallery/AlbumDetailModal.jsx'
import DriveImage from '../gallery/DriveImage.jsx'

const ThreeAmbientCanvas = lazy(() => import('./ThreeAmbientCanvas.jsx'))

const HIGHLIGHT_LIMIT = 8

export default function SpecialDateModal({
  specialDate,
  totalCount = 4,
  onClose,
}) {
  const [ambientActive, setAmbientActive] = useState(true)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [albumModalOpen, setAlbumModalOpen] = useState(false)

  const titleId = useId()
  const closeButtonRef = useRef(null)

  const album = specialDate?.album ?? null
  const allItems = useMemo(
    () => (Array.isArray(album?.items) ? album.items : []),
    [album],
  )
  const highlightItems = useMemo(
    () => allItems.slice(0, HIGHLIGHT_LIMIT),
    [allItems],
  )

  const totalMedia =
    allItems.length > 0
      ? allItems.length
      : (Number(album?.photoCount) || 0) + (Number(album?.videoCount) || 0)

  const isChildModalOpen = lightboxIndex !== null || albumModalOpen

  // Body scroll lock with clean restoration
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Focus close button on open and restore previous focus on close
  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    closeButtonRef.current?.focus()

    return () => {
      previouslyFocused?.focus()
    }
  }, [])

  // Esc closes this modal only when no inner Lightbox or AlbumDetailModal is open
  useEffect(() => {
    if (isChildModalOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isChildModalOpen, onClose])

  if (!specialDate || typeof document === 'undefined') {
    return null
  }

  const orderLabel = String(specialDate.order ?? 1).padStart(2, '0')
  const totalLabel = String(totalCount).padStart(2, '0')
  const subtitleText = specialDate.subtitle || '[Cerita Singkat]'
  const dateText = specialDate.date || '[Tanggal]'
  const locationText = specialDate.location || '[Lokasi]'

  return createPortal(
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget && !isChildModalOpen) {
            onClose()
          }
        }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-[#18130F]/85 p-0 backdrop-blur-xs sm:items-center sm:p-4 lg:p-6"
      >
        <div className="relative flex max-h-[94dvh] w-full max-w-[1040px] flex-col overflow-hidden rounded-t-xl border border-[#E5B769]/30 bg-[#221C17] text-[#F7F2EA] shadow-[0_28px_70px_-18px_rgba(10,8,6,0.78)] sm:max-h-[90dvh] sm:rounded-xl">
          {/* Interactive Three.js Warm Ambient Canvas — mounted strictly while modal is open */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <Suspense fallback={null}>
              <ThreeAmbientCanvas
                palette={specialDate.palette}
                preset={specialDate.preset}
                active={ambientActive && !isChildModalOpen}
                className="h-full w-full"
              />
            </Suspense>
            {/* Subtle dark radial veil to preserve WCAG AA text legibility over luminous bokeh */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(34,28,23,0.28)_0%,rgba(34,28,23,0.72)_70%,rgba(34,28,23,0.88)_100%)]" />
          </div>

          {/* Foreground Editorial Content */}
          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            {/* Top Bar */}
            <header className="flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b border-[#F7F2EA]/12 bg-[#221C17]/70 px-4 py-3.5 backdrop-blur-[2px] sm:px-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5B769]/40 bg-[#E5B769]/12 px-3 py-1 font-mono text-xs font-medium text-[#E5B769] tabular-nums">
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  {orderLabel} / {totalLabel} · Tanggal Spesial
                </span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAmbientActive((prev) => !prev)}
                  aria-pressed={ambientActive}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                    ambientActive
                      ? 'border-[#E5B769]/55 bg-[#E5B769]/18 text-[#F7F2EA] hover:bg-[#E5B769]/28'
                      : 'border-[#F7F2EA]/22 bg-[#221C17]/80 text-[#D8CEC2] hover:bg-[#F7F2EA]/12 hover:text-[#F7F2EA]'
                  }`}
                >
                  {ambientActive ? (
                    <Sparkles
                      className="h-3.5 w-3.5 text-[#E5B769]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  ) : (
                    <Moon
                      className="h-3.5 w-3.5 text-[#D8CEC2]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <span>{ambientActive ? 'Cahaya: Aktif' : 'Cahaya: Hening'}</span>
                </button>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup ruang tanggal spesial"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F7F2EA]/22 bg-[#221C17]/80 text-[#F7F2EA] transition-colors hover:border-[#F7F2EA]/40 hover:bg-[#F7F2EA]/14"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            </header>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-7">
              {/* Hero Strip */}
              <div className="flex flex-col gap-5 border-b border-[#F7F2EA]/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="min-w-0 max-w-[60ch]">
                  <h2
                    id={titleId}
                    className="font-serif text-3xl leading-tight font-medium tracking-tight text-[#F7F2EA] sm:text-4xl"
                  >
                    {specialDate.title}
                  </h2>

                  <dl className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#D8CEC2]">
                    <div className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="h-3.5 w-3.5 shrink-0 text-[#E5B769]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Tanggal</dt>
                      <dd>{dateText}</dd>
                    </div>

                    <div className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#E5B769]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Lokasi</dt>
                      <dd>{locationText}</dd>
                    </div>
                  </dl>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#D8CEC2] sm:text-base">
                    {subtitleText}
                  </p>

                  <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#E5B769]">
                    <Hand
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>
                      Gerakkan kursor atau sentuh layar untuk berinteraksi dengan
                      cahaya
                    </span>
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setAlbumModalOpen(true)}
                    disabled={!album}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#E5B769] px-5 py-2.5 text-sm font-semibold text-[#221C17] transition-colors hover:bg-[#ECC57D] disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto"
                  >
                    <Images
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Buka Seluruh Album ({totalMedia} Media)
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Curated Highlight Strip */}
              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-medium text-[#F7F2EA] sm:text-xl">
                    Sorotan Momen
                  </h3>
                  <span className="font-mono text-xs text-[#D8CEC2] tabular-nums">
                    {String(highlightItems.length).padStart(2, '0')} dari{' '}
                    {String(totalMedia).padStart(2, '0')} media
                  </span>
                </div>

                {highlightItems.length === 0 ? (
                  <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-[#F7F2EA]/14 bg-[#221C17]/75 px-6 py-12 text-center">
                    <FolderOpen
                      className="h-6 w-6 text-[#E5B769]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm text-[#D8CEC2]">
                      Belum ada sorotan media untuk tanggal spesial ini.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {highlightItems.map((media, idx) => {
                      const isVideo = media.type === 'video'
                      return (
                        <button
                          key={`${media.id}-${idx}`}
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Buka ${isVideo ? 'video' : 'foto'} ${
                            media.name || `${idx + 1}`
                          } dari ${specialDate.title}`}
                          className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-md border border-[#F7F2EA]/18 bg-[#2D251F] text-left transition-colors hover:border-[#E5B769]/80 focus-visible:ring-2 focus-visible:ring-[#E5B769]"
                        >
                          <DriveImage
                            fileId={media.id}
                            width={640}
                            alt={
                              media.caption && media.caption !== '[Cerita Singkat]'
                                ? media.caption
                                : `${specialDate.title} — ${
                                    media.name || `Media ${idx + 1}`
                                  }`
                            }
                            type={media.type}
                            placeholderLabel={
                              isVideo ? 'Video Drive' : 'Foto Drive'
                            }
                            imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                          />

                          {isVideo && (
                            <>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#221C17]/25 transition-colors group-hover:bg-[#221C17]/35"
                              >
                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F2EA]/35 bg-[#221C17]/85 text-[#F7F2EA] shadow-sm transition-transform duration-200 group-hover:scale-105">
                                  <Play
                                    className="ml-0.5 h-4 w-4 fill-current"
                                    strokeWidth={1.75}
                                  />
                                </span>
                              </span>
                              <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#221C17]/88 px-2 py-0.5 font-mono text-[11px] font-medium text-[#F7F2EA]">
                                <Film
                                  className="h-3 w-3 text-[#E5B769]"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span>Video</span>
                              </span>
                            </>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {albumModalOpen && album && (
        <AlbumDetailModal
          album={album}
          onClose={() => setAlbumModalOpen(false)}
        />
      )}

      {lightboxIndex !== null && (
        <Lightbox
          items={allItems}
          currentIndex={lightboxIndex}
          albumTitle={specialDate.title}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>,
    document.body,
  )
}
