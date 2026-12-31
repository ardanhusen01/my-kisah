import { useId, useMemo, useState } from 'react'
import {
  ArrowDownAZ,
  ExternalLink,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Info,
  ListOrdered,
  RotateCcw,
  Search,
  Star,
  X,
} from 'lucide-react'
import { ALBUMS, DRIVE_ROOT_ID, PHASES } from '../../data/albums.js'
import { getDriveFolderUrl } from '../../utils/driveMedia.js'
import AlbumDetailModal from './AlbumDetailModal.jsx'
import DriveImage from './DriveImage.jsx'

function formatMediaCounts(photoCount, videoCount) {
  const parts = []
  if (photoCount > 0) parts.push(`${photoCount} Foto`)
  if (videoCount > 0) parts.push(`${videoCount} Video`)
  return parts.length > 0 ? parts.join(' · ') : '0 Media'
}

export default function GallerySection() {
  const [activePhase, setActivePhase] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('order')
  const [selectedAlbumId, setSelectedAlbumId] = useState(null)
  const [showDriveNote, setShowDriveNote] = useState(true)

  const searchInputId = useId()

  const totals = useMemo(() => {
    return ALBUMS.reduce(
      (acc, album) => {
        acc.photos += Number(album.photoCount) || 0
        acc.videos += Number(album.videoCount) || 0
        return acc
      },
      { albums: ALBUMS.length, photos: 0, videos: 0 },
    )
  }, [])

  const phaseCounts = useMemo(() => {
    const counts = { Semua: ALBUMS.length }
    for (const album of ALBUMS) {
      counts[album.phase] = (counts[album.phase] || 0) + 1
    }
    return counts
  }, [])

  const filteredAlbums = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    const matching = ALBUMS.filter((album) => {
      if (activePhase !== 'Semua' && album.phase !== activePhase) {
        return false
      }
      if (!normalizedQuery) return true

      const searchableFields = [
        album.title,
        album.driveFolderName,
        album.phase,
        album.date,
        album.location,
        album.summary,
      ]
      return searchableFields.some(
        (field) =>
          typeof field === 'string' &&
          field.toLowerCase().includes(normalizedQuery),
      )
    })

    const sorted = [...matching]
    if (sortBy === 'alpha') {
      sorted.sort((a, b) =>
        (a.title || '').localeCompare(b.title || '', 'id', {
          sensitivity: 'base',
        }),
      )
    } else {
      sorted.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    }

    return sorted
  }, [activePhase, searchQuery, sortBy])

  const selectedAlbum = useMemo(
    () => ALBUMS.find((album) => album.id === selectedAlbumId) ?? null,
    [selectedAlbumId],
  )

  const hasActiveFilters =
    activePhase !== 'Semua' || searchQuery.trim().length > 0

  const handleResetFilters = () => {
    setActivePhase('Semua')
    setSearchQuery('')
  }

  const rootDriveUrl = getDriveFolderUrl(DRIVE_ROOT_ID)

  return (
    <section
      id="galeri"
      aria-labelledby="galeri-heading"
      className="scroll-mt-20 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Top Bar (No eyebrow/kicker above H2) */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[56ch]">
            <h2 id="galeri-heading" className="type-h2">
              Galeri Momen
            </h2>
            <p className="type-meta mt-2 text-ink-secondary tabular-nums">
              {totals.albums} Album · {totals.photos} Foto · {totals.videos}{' '}
              Video
              {hasActiveFilters && (
                <span className="text-accent-hover">
                  {' '}
                  · Menampilkan {String(filteredAlbums.length).padStart(2, '0')}
                </span>
              )}
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
            <div className="relative flex-1 sm:w-64 lg:w-72">
              <label htmlFor={searchInputId} className="sr-only">
                Cari album momen
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-secondary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id={searchInputId}
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cari momen, lokasi, fase…"
                autoComplete="off"
                className="min-h-11 w-full rounded-sm border border-border-strong bg-canvas py-2 pr-11 pl-10 text-base text-ink placeholder:text-ink-secondary transition-colors focus:border-accent focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus kata kunci pencarian"
                  className="absolute top-1/2 right-0 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Urutkan album"
              className="inline-flex shrink-0 items-center rounded-sm border border-border-subtle bg-surface p-0.5"
            >
              <button
                type="button"
                onClick={() => setSortBy('order')}
                aria-pressed={sortBy === 'order'}
                className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:flex-initial ${
                  sortBy === 'order'
                    ? 'bg-canvas text-ink shadow-2xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <ListOrdered className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Urutan</span>
              </button>

              <button
                type="button"
                onClick={() => setSortBy('alpha')}
                aria-pressed={sortBy === 'alpha'}
                className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:flex-initial ${
                  sortBy === 'alpha'
                    ? 'bg-canvas text-ink shadow-2xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                <ArrowDownAZ className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>A–Z</span>
              </button>
            </div>
          </div>
        </div>

        {/* Horizontally Scrollable Phase Filter Pill Bar */}
        <div className="mt-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            role="group"
            aria-label="Filter fase perjalanan"
            className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {PHASES.map((phase) => {
              const isSelected = activePhase === phase
              const count = phaseCounts[phase] ?? 0
              return (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setActivePhase(phase)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'border-accent-hover bg-accent-hover text-white'
                      : 'border-border-subtle bg-surface text-ink hover:border-border-strong hover:bg-surface-hover'
                  }`}
                >
                  <span>{phase}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-white' : 'text-ink-secondary'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Album Grid or Empty State */}
        {filteredAlbums.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-lg border border-border-subtle bg-surface px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border-subtle bg-canvas text-accent">
              <FolderOpen className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <h3 className="mt-4 font-serif text-xl font-medium text-ink">
              Tidak ada album yang cocok
            </h3>
            <p className="type-caption mt-2 max-w-[44ch] text-ink-secondary">
              Coba ubah kata kunci pencarian atau pilih fase perjalanan lain
              untuk melihat seluruh arsip momen.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm bg-accent-hover px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#874430]"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredAlbums.map((album) => {
              const orderLabel = `${String(album.order ?? 1).padStart(
                2,
                '0',
              )}/${String(totals.albums).padStart(2, '0')}`
              const coverItem = album.items?.find(
                (item) => item.id === album.coverId,
              )
              const coverType =
                coverItem?.type ??
                (album.photoCount === 0 && album.videoCount > 0
                  ? 'video'
                  : 'image')
              const mediaSummary = formatMediaCounts(
                album.photoCount,
                album.videoCount,
              )

              return (
                <article
                  key={album.id}
                  className="group overflow-hidden rounded-md border border-border-subtle bg-surface transition-colors hover:border-border-strong"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedAlbumId(album.id)}
                    aria-label={`Buka album ${album.title} (${mediaSummary})`}
                    className="flex h-full w-full cursor-pointer flex-col rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                  >
                    {/* Uniform 4:3 Cover Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border-subtle bg-surface">
                      <DriveImage
                        fileId={album.coverId}
                        width={800}
                        alt={`Sampul album ${album.title}`}
                        type={coverType}
                        placeholderLabel={album.title}
                        imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />

                      {/* Order index pill */}
                      <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center rounded-full bg-overlay-dark/80 px-2.5 py-1 font-mono text-[11px] font-medium text-overlay-text tabular-nums backdrop-blur-xs">
                        {orderLabel}
                      </span>

                      {/* Subtle Champagne Gold badge for Special Dates */}
                      {album.isSpecial && (
                        <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-special-border bg-special-tint/95 px-2.5 py-1 text-[11px] font-medium text-ink shadow-2xs">
                          <Star
                            className="h-3 w-3 text-special"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>Tanggal Spesial</span>
                        </span>
                      )}
                    </div>

                    {/* Clean Editorial Metadata Body */}
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div>
                        <h3 className="font-serif text-[1.1875rem] leading-[1.35] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-accent-hover">
                          {album.title}
                        </h3>
                        <p className="mt-1 text-xs text-ink-secondary">
                          {album.phase}
                          {album.date ? ` · ${album.date}` : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-border-subtle/80 pt-3 font-mono text-xs text-ink-secondary tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          {album.photoCount > 0 ? (
                            <ImageIcon
                              className="h-3.5 w-3.5 text-accent"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : (
                            <Film
                              className="h-3.5 w-3.5 text-accent"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          )}
                          <span>{mediaSummary}</span>
                        </span>
                        <span className="text-ink-secondary transition-colors group-hover:text-ink">
                          Lihat →
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              )
            })}
          </div>
        )}

        {/* Subtle Non-Intrusive Google Drive Source Note */}
        {showDriveNote && (
          <div className="mt-8 flex items-start justify-between gap-3 rounded-md border border-border-subtle bg-surface/75 px-4 py-3 text-xs text-ink-secondary">
            <div className="flex items-start gap-2.5 leading-relaxed">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p>
                Media dimuat langsung dari Google Drive{' '}
                <strong className="font-medium text-ink">My Kisah</strong>. Jika
                foto menampilkan arsip placeholder, pastikan izin folder Drive
                diatur ke{' '}
                <em className="not-italic font-medium text-ink">
                  Anyone with the link — Viewer
                </em>
                .{' '}
                {DRIVE_ROOT_ID && (
                  <a
                    href={rootDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent-hover underline decoration-accent-hover/50 underline-offset-2 transition-colors hover:text-ink"
                  >
                    <span>Buka folder Drive</span>
                    <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
                  </a>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowDriveNote(false)}
              aria-label="Tutup catatan Google Drive"
              className="-mt-1.5 -mr-1.5 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-surface-hover hover:text-ink"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      {/* Album Detail Sheet Modal */}
      {selectedAlbum && (
        <AlbumDetailModal
          key={selectedAlbum.id}
          album={selectedAlbum}
          totalAlbums={totals.albums}
          onClose={() => setSelectedAlbumId(null)}
        />
      )}
    </section>
  )
}
