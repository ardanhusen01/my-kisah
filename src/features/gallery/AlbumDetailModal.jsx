import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Calendar,
  ExternalLink,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  MapPin,
  Play,
  Star,
  X,
} from 'lucide-react'
import Lightbox from '../../components/Lightbox.jsx'
import { getDriveFolderUrl } from '../../utils/driveMedia.js'
import DriveImage from './DriveImage.jsx'

const INITIAL_BATCH_SIZE = 48

export default function AlbumDetailModal({ album, totalAlbums = 35, onClose }) {
  const [mediaFilter, setMediaFilter] = useState('all')
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const titleId = useId()
  const closeButtonRef = useRef(null)

  const items = useMemo(
    () => (Array.isArray(album?.items) ? album.items : []),
    [album],
  )

  const photoItems = useMemo(
    () => items.filter((item) => item.type === 'image'),
    [items],
  )
  const videoItems = useMemo(
    () => items.filter((item) => item.type === 'video'),
    [items],
  )

  const filterTabs = useMemo(() => {
    if (items.length === 0) return []
    const tabs = [{ id: 'all', label: 'Semua', count: items.length }]
    if (photoItems.length > 0) {
      tabs.push({ id: 'image', label: 'Foto', count: photoItems.length })
    }
    if (videoItems.length > 0) {
      tabs.push({ id: 'video', label: 'Video', count: videoItems.length })
    }
    return tabs
  }, [items.length, photoItems.length, videoItems.length])

  const visibleItems = useMemo(() => {
    if (mediaFilter === 'image') return photoItems
    if (mediaFilter === 'video') return videoItems
    return items
  }, [items, mediaFilter, photoItems, videoItems])

  const displayedItems = useMemo(
    () => visibleItems.slice(0, visibleCount),
    [visibleCount, visibleItems],
  )
  const remainingCount = Math.max(0, visibleItems.length - displayedItems.length)

  const isLightboxOpen = lightboxIndex !== null

  // Body scroll lock with guaranteed cleanup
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

  // Esc closes modal only when Lightbox is not open on top
  useEffect(() => {
    if (isLightboxOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen, onClose])

  if (!album || typeof document === 'undefined') {
    return null
  }

  const folderUrl = getDriveFolderUrl(album.driveFolderId)
  const orderBadge = `${String(album.order ?? 1).padStart(2, '0')}/${String(
    totalAlbums,
  ).padStart(2, '0')}`
  const summaryText = album.summary || '[Cerita Singkat]'

  return createPortal(
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose()
          }
        }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-overlay-dark/80 p-0 backdrop-blur-xs sm:items-center sm:p-4 lg:p-6"
      >
        <div className="flex max-h-[94dvh] w-full max-w-[1080px] flex-col overflow-hidden rounded-t-xl border border-border-strong bg-canvas text-ink shadow-[0_24px_60px_-20px_rgba(34,28,23,0.45)] sm:max-h-[90dvh] sm:rounded-xl">
          {/* Editorial Modal Header */}
          <header className="shrink-0 border-b border-border-subtle bg-canvas px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-ink-secondary tabular-nums">
                    {orderBadge}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-xs font-medium text-ink-secondary">
                    <Layers
                      className="h-3.5 w-3.5 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{album.phase}</span>
                  </span>

                  {album.isSpecial && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-special-border bg-special-tint px-2.5 py-0.5 text-xs font-medium text-ink">
                      <Star
                        className="h-3.5 w-3.5 text-special"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>Tanggal Spesial</span>
                    </span>
                  )}
                </div>

                <h2
                  id={titleId}
                  className="mt-2.5 font-serif text-2xl leading-tight font-medium tracking-tight text-ink sm:text-[1.75rem]"
                >
                  {album.title}
                </h2>

                <dl className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-ink-secondary">
                  {album.date && (
                    <div className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="h-3.5 w-3.5 text-accent"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Tanggal</dt>
                      <dd>{album.date}</dd>
                    </div>
                  )}

                  {album.location && (
                    <div className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="h-3.5 w-3.5 text-accent"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <dt className="sr-only">Lokasi</dt>
                      <dd>{album.location}</dd>
                    </div>
                  )}
                </dl>

                <p className="type-caption mt-3 max-w-[66ch] text-ink-secondary">
                  {summaryText}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {album.driveFolderId && (
                  <a
                    href={folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden min-h-11 items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-hover sm:inline-flex"
                  >
                    <span>Buka di Drive</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup detail album"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-hover"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Filter tabs + mobile Drive link */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {filterTabs.length > 0 ? (
                <div
                  role="tablist"
                  aria-label="Filter jenis media album"
                  className="flex items-center gap-2 overflow-x-auto pb-0.5"
                >
                  {filterTabs.map((tab) => {
                    const isActive = mediaFilter === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setMediaFilter(tab.id)
                          setVisibleCount(INITIAL_BATCH_SIZE)
                          setLightboxIndex(null)
                        }}
                        className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border-accent-hover bg-accent-hover text-white'
                            : 'border-border-subtle bg-surface text-ink hover:bg-surface-hover'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-white' : 'text-ink-secondary'
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <span className="font-mono text-xs text-ink-secondary">
                  0 Media tersimpan
                </span>
              )}

              {album.driveFolderId && (
                <a
                  href={folderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:bg-surface-hover sm:hidden"
                >
                  <span>Buka di Drive</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              )}
            </div>
          </header>

          {/* Scrollable Media Grid Body */}
          <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
            {visibleItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-border-subtle bg-surface px-6 py-14 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border-subtle bg-canvas text-accent">
                  <FolderOpen className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-ink">
                  Belum ada media di folder ini
                </h3>
                <p className="type-caption mt-2 max-w-[44ch] text-ink-secondary">
                  Album ini belum memiliki foto atau video yang terindeks. Kamu
                  bisa memeriksa langsung folder sumbernya di Google Drive.
                </p>
                {album.driveFolderId && (
                  <a
                    href={folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm bg-accent-hover px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#874430]"
                  >
                    <span>Buka Folder di Drive</span>
                    <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                )}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {displayedItems.map((item, idx) => {
                  const isVideo = item.type === 'video'
                  return (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Buka ${isVideo ? 'video' : 'foto'} ${
                        item.name || `${idx + 1}`
                      } dari album ${album.title}`}
                      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-md border border-border-subtle bg-surface text-left transition-colors hover:border-border-strong focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <DriveImage
                        fileId={item.id}
                        width={640}
                        alt={
                          item.caption && item.caption !== '[Cerita Singkat]'
                            ? item.caption
                            : `${album.title} — ${item.name || `Media ${idx + 1}`}`
                        }
                        type={item.type}
                        placeholderLabel={isVideo ? 'Video Drive' : 'Foto Drive'}
                        imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />

                      {isVideo ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/20 transition-colors group-hover:bg-ink/30"
                          >
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-overlay-text/30 bg-overlay-dark/85 text-overlay-text shadow-sm transition-transform duration-200 group-hover:scale-105">
                              <Play
                                className="ml-0.5 h-4 w-4 fill-current"
                                strokeWidth={1.75}
                              />
                            </span>
                          </span>
                          <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-overlay-dark/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-overlay-text">
                            <Film
                              className="h-3 w-3 text-special"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>Video</span>
                          </span>
                        </>
                      ) : (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-overlay-dark/75 px-2 py-0.5 font-mono text-[11px] text-overlay-text opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        >
                          <ImageIcon className="h-3 w-3" strokeWidth={1.75} />
                          <span>{String(idx + 1).padStart(2, '0')}</span>
                        </span>
                      )}
                    </button>
                  )
                  })}
                </div>

                {remainingCount > 0 && (
                  <div className="mt-6 flex flex-col items-center justify-center gap-2 border-t border-border-subtle pt-5">
                    <p className="font-mono text-xs text-ink-secondary tabular-nums">
                      Menampilkan {displayedItems.length} dari{' '}
                      {visibleItems.length} media
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + INITIAL_BATCH_SIZE)
                      }
                      className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
                    >
                      Muat {Math.min(INITIAL_BATCH_SIZE, remainingCount)} Media
                      Lainnya
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {isLightboxOpen && (
        <Lightbox
          items={visibleItems}
          currentIndex={lightboxIndex}
          albumTitle={album.title}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>,
    document.body,
  )
}
