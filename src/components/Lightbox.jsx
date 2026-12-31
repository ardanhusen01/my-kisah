import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Film,
  Image as ImageIcon,
  X,
} from 'lucide-react'
import DriveImage from '../features/gallery/DriveImage.jsx'
import {
  getDriveImageUrl,
  getDriveVideoPreviewUrl,
  getDriveViewUrl,
} from '../utils/driveMedia.js'

const SWIPE_THRESHOLD_PX = 45

function VideoStage({ fileId, title }) {
  const [iframeLoaded, setIframeLoaded] = useState(false)
  const previewUrl = getDriveVideoPreviewUrl(fileId)
  const viewUrl = getDriveViewUrl(fileId)

  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-md border border-overlay-text/15 bg-[#191410]">
        {!iframeLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-overlay-text/75"
          >
            <Film className="h-7 w-7 text-special" strokeWidth={1.75} />
            <span className="font-mono text-xs">Memuat pratinjau video…</span>
          </div>
        )}

        <iframe
          src={previewUrl}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          onLoad={() => setIframeLoaded(true)}
          className="relative z-10 h-full w-full border-0"
        />
      </div>

      <a
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-overlay-text/20 bg-overlay-text/10 px-4 py-2 text-sm font-medium text-overlay-text transition-colors hover:bg-overlay-text/18"
      >
        <span>Buka Video di Drive</span>
        <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
      </a>
    </div>
  )
}

export default function Lightbox({
  items,
  currentIndex,
  albumTitle,
  onClose,
  onNavigate,
}) {
  const headingId = useId()
  const dialogRef = useRef(null)
  const mobileCloseButtonRef = useRef(null)
  const desktopCloseButtonRef = useRef(null)
  const touchStartRef = useRef(null)

  const total = items?.length ?? 0
  const safeIndex = total > 0 ? Math.min(Math.max(currentIndex, 0), total - 1) : -1
  const currentItem = safeIndex >= 0 ? items[safeIndex] : null
  const canNavigate = total > 1

  const handlePrev = useCallback(() => {
    if (!canNavigate) return
    onNavigate((safeIndex - 1 + total) % total)
  }, [canNavigate, onNavigate, safeIndex, total])

  const handleNext = useCallback(() => {
    if (!canNavigate) return
    onNavigate((safeIndex + 1) % total)
  }, [canNavigate, onNavigate, safeIndex, total])

  // Lock body scroll safely (preserves parent modal lock if nested)
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Focus visible close button on open and restore focus to previously focused element
  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    if (desktopCloseButtonRef.current?.offsetParent !== null) {
      desktopCloseButtonRef.current?.focus()
    } else if (mobileCloseButtonRef.current?.offsetParent !== null) {
      mobileCloseButtonRef.current?.focus()
    } else {
      dialogRef.current?.focus()
    }

    return () => {
      previouslyFocused?.focus()
    }
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handlePrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown, { capture: true })
    return () =>
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
  }, [handleNext, handlePrev, onClose])

  // Quietly preload adjacent images
  useEffect(() => {
    if (!canNavigate || safeIndex < 0) return

    const adjacentIndices = [
      (safeIndex + 1) % total,
      (safeIndex - 1 + total) % total,
    ]
    const seen = new Set()

    adjacentIndices.forEach((idx) => {
      const candidate = items[idx]
      if (!candidate || candidate.type !== 'image' || !candidate.id) return
      if (seen.has(candidate.id)) return
      seen.add(candidate.id)

      const img = new window.Image()
      img.referrerPolicy = 'no-referrer'
      img.decoding = 'async'
      img.src = getDriveImageUrl(candidate.id, 1600)
    })
  }, [canNavigate, items, safeIndex, total])

  if (!currentItem || typeof document === 'undefined') {
    return null
  }

  const handleTouchStart = (event) => {
    if (!canNavigate || event.touches.length !== 1) return
    const touch = event.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    if (!canNavigate || !touchStartRef.current) return
    const touch = event.changedTouches[0]
    if (!touch) return

    const deltaX = touch.clientX - touchStartRef.current.x
    const deltaY = touch.clientY - touchStartRef.current.y
    touchStartRef.current = null

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {
      if (deltaX < 0) {
        handleNext()
      } else {
        handlePrev()
      }
    }
  }

  const counterText = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    total,
  ).padStart(2, '0')}`
  const isVideo = currentItem.type === 'video'
  const captionText = currentItem.caption || '[Cerita Singkat]'
  const externalViewUrl = getDriveViewUrl(currentItem.id)

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      className="fixed inset-0 z-[60] flex flex-col bg-overlay-dark text-overlay-text backdrop-blur-sm focus:outline-none"
    >
      {/* Main 2-column desktop / stacked mobile layout */}
      <div className="grid h-full w-full grid-cols-1 overflow-y-auto lg:grid-cols-[1fr_340px] lg:overflow-hidden">
        {/* Media Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose()
            }
          }}
          className="relative flex min-h-[52dvh] flex-col items-center justify-center p-4 sm:p-6 lg:min-h-0 lg:p-10"
        >
          {/* Mobile quick close bar above stage */}
          <div className="mb-3 flex w-full items-center justify-between lg:hidden">
            <span className="font-mono text-xs text-overlay-text/80 tabular-nums">
              {counterText}
            </span>
            <button
              ref={mobileCloseButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau media"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-overlay-text/20 bg-overlay-text/10 text-overlay-text transition-colors hover:bg-overlay-text/20"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          {isVideo ? (
            <VideoStage
              key={currentItem.id}
              fileId={currentItem.id}
              title={currentItem.name || `Video ${albumTitle}`}
            />
          ) : (
            <div className="relative flex h-[48dvh] w-full max-w-5xl items-center justify-center sm:h-[58dvh] lg:h-[calc(100dvh-5rem)]">
              <DriveImage
                fileId={currentItem.id}
                width={1600}
                alt={`${albumTitle} — ${currentItem.name || `Foto ${safeIndex + 1}`}`}
                type="image"
                fit="contain"
                loading="eager"
                placeholderLabel="Foto tidak dapat dimuat"
                className="rounded-md"
              />
            </div>
          )}

          {/* Subtle desktop stage edge arrows */}
          {canNavigate && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Media sebelumnya"
                className="absolute top-1/2 left-4 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-overlay-text/20 bg-overlay-dark/80 text-overlay-text transition-colors hover:bg-overlay-text/15 lg:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Media berikutnya"
                className="absolute top-1/2 right-4 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-overlay-text/20 bg-overlay-dark/80 text-overlay-text transition-colors hover:bg-overlay-text/15 lg:inline-flex"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </>
          )}
        </div>

        {/* Editorial Side Panel */}
        <aside className="flex flex-col justify-between border-t border-overlay-text/15 bg-[#221C17]/95 p-5 sm:p-6 lg:h-full lg:overflow-y-auto lg:border-t-0 lg:border-l">
          <div className="space-y-5">
            {/* Panel top row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-overlay-text/80 tabular-nums">
                  <span>{counterText}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    {isVideo ? (
                      <Film
                        className="h-3.5 w-3.5 text-special"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ) : (
                      <ImageIcon
                        className="h-3.5 w-3.5 text-special"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                    <span>{isVideo ? 'Video' : 'Foto'}</span>
                  </span>
                </div>

                <h2
                  id={headingId}
                  className="mt-2 font-serif text-xl leading-snug font-medium text-overlay-text"
                >
                  {albumTitle}
                </h2>
              </div>

              <button
                ref={desktopCloseButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup lightbox"
                className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-overlay-text/20 bg-overlay-text/10 text-overlay-text transition-colors hover:bg-overlay-text/20 lg:inline-flex"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Caption */}
            <div className="border-y border-overlay-text/15 py-4">
              <p className="text-sm leading-relaxed text-overlay-text/90">
                {captionText}
              </p>
            </div>

            {/* Metadata list */}
            <dl className="space-y-3 text-xs text-overlay-text/80">
              {currentItem.date && (
                <div className="flex items-start gap-2.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-special"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="sr-only">Tanggal</dt>
                    <dd className="font-mono">{currentItem.date}</dd>
                  </div>
                </div>
              )}

              {currentItem.name && (
                <div className="flex items-start gap-2.5">
                  <FileText
                    className="mt-0.5 h-4 w-4 shrink-0 text-special"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="sr-only">Nama berkas</dt>
                    <dd className="font-mono break-all text-overlay-text/80">
                      {currentItem.name}
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            <div>
              <a
                href={externalViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-overlay-text/20 bg-overlay-text/8 px-3.5 py-2 text-xs font-medium text-overlay-text transition-colors hover:bg-overlay-text/16"
              >
                <span>Buka berkas di Drive</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Navigation footer */}
          <div className="mt-6 border-t border-overlay-text/15 pt-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canNavigate}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-overlay-text/20 bg-overlay-text/10 px-3 text-sm font-medium text-overlay-text transition-colors hover:bg-overlay-text/18 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canNavigate}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-overlay-text/20 bg-overlay-text/10 px-3 text-sm font-medium text-overlay-text transition-colors hover:bg-overlay-text/18 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Berikutnya</span>
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {canNavigate && (
              <p className="mt-3 text-center font-mono text-[11px] text-overlay-text/65">
                Geser atau gunakan tombol panah ← → · Esc untuk tutup
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>,
    document.body,
  )
}
