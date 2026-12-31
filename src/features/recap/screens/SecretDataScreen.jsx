import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  FileText,
  FolderOpen,
  HardDrive,
  Images,
  Sparkles,
  X,
} from 'lucide-react'
import DriveImage from '../../gallery/DriveImage.jsx'

function getFolderIcon(folder) {
  if (Array.isArray(folder?.photos)) {
    return Images
  }
  if (folder?.id === 'future') {
    return Sparkles
  }
  return FileText
}

export default function SecretDataScreen({
  folders = [],
  onBack,
  onWindowOpenChange,
}) {
  const prefersReducedMotion = useReducedMotion()
  const [activeFolderId, setActiveFolderId] = useState(null)
  const triggerRefs = useRef({})
  const closeWinBtnRef = useRef(null)

  const activeFolder = useMemo(
    () => folders.find((f) => f.id === activeFolderId) ?? null,
    [folders, activeFolderId],
  )

  useEffect(() => {
    onWindowOpenChange?.(Boolean(activeFolder))
    return () => onWindowOpenChange?.(false)
  }, [activeFolder, onWindowOpenChange])

  // Escape dismisses ONLY the inner archive window, without closing the whole console
  useEffect(() => {
    if (!activeFolder) return undefined

    closeWinBtnRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopImmediatePropagation()
        const prevId = activeFolder.id
        setActiveFolderId(null)
        window.requestAnimationFrame(() => {
          triggerRefs.current[prevId]?.focus()
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [activeFolder])

  const closeWindow = () => {
    const prevId = activeFolder?.id
    setActiveFolderId(null)
    if (prevId) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[prevId]?.focus()
      })
    }
  }

  return (
    <div className="relative flex h-full flex-col justify-between gap-5">
      {/* Archival OS Desktop Top Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-console-paper/20 bg-[#342B3E] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-console-gold">
          <HardDrive className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>SECRET DATA · ARCHIVAL DESKTOP</span>
        </div>
        <span className="font-mono text-xs text-console-paper/80 tabular-nums">
          {folders.length} Folder Arsip
        </span>
      </div>

      {/* Desktop Grid of 3 Illustrated Tactile Folder Cards */}
      <div className="flex-1">
        <p className="mb-4 text-sm text-console-paper/85">
          Pilih salah satu folder arsip di bawah ini untuk membuka catatan dan
          kolase kenangan tersimpan.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {folders.map((folder) => {
            const IconComponent = getFolderIcon(folder)
            const isPhotos = Array.isArray(folder.photos)
            return (
              <button
                key={folder.id}
                ref={(el) => {
                  triggerRefs.current[folder.id] = el
                }}
                type="button"
                onClick={() => setActiveFolderId(folder.id)}
                className="group relative flex min-h-[168px] cursor-pointer flex-col justify-between rounded-xl border-2 border-console-ink bg-console-paper p-4 text-left text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FFFDF9]"
              >
                {/* Illustrated Folder Tab Silhouette */}
                <div className="flex items-start justify-between gap-2">
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="block h-2.5 w-8 rounded-t-sm border-2 border-b-0 border-console-ink bg-console-gold"
                    />
                    <div className="flex h-11 w-14 items-center justify-center rounded-b-md rounded-tr-md border-2 border-console-ink bg-console-shell text-console-ink transition-colors group-hover:bg-[#EAB6BE]">
                      <FolderOpen className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  </div>

                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink-secondary">
                    <IconComponent className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[11px] text-ink-secondary">
                    {folder.subtitle || 'Arsip'}
                  </p>
                  <h3 className="mt-0.5 font-serif text-base font-medium leading-snug text-console-ink">
                    {folder.title}
                  </h3>
                  <div className="mt-2 flex items-center justify-between border-t border-border-subtle pt-2 font-mono text-[11px] text-ink-secondary tabular-nums">
                    <span>{folder.updatedAt || '[Tanggal]'}</span>
                    <span>
                      {isPhotos
                        ? `${folder.photos.length} foto`
                        : `${(folder.body || []).length} catatan`}
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Classic Warm Paper OS Window Modal Overlay (Scoped inside screen) */}
      <AnimatePresence>
        {activeFolder && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeWindow()
              }
            }}
            className="fixed inset-0 z-20 flex items-center justify-center bg-[#18131D]/75 p-3 sm:absolute sm:inset-0 sm:rounded-lg sm:p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Arsip ${activeFolder.title}`}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex max-h-[85dvh] w-full max-w-[680px] flex-col overflow-hidden rounded-xl border-2 border-console-ink bg-console-paper text-console-ink shadow-[0_12px_28px_rgba(14,10,18,0.55)] sm:max-h-full"
            >
              {/* Crisp Espresso Classic Window Header Bar */}
              <div className="flex items-center justify-between gap-3 border-b-2 border-console-ink bg-console-ink px-3.5 py-2 text-console-paper">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div aria-hidden="true" className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-console-shell" />
                    <span className="h-2.5 w-2.5 rounded-full bg-console-gold" />
                    <span className="h-2.5 w-2.5 rounded-full bg-console-paper/60" />
                  </div>
                  <span className="truncate font-mono text-xs font-medium tracking-wider text-console-paper">
                    {activeFolder.title}
                  </span>
                </div>

                <button
                  ref={closeWinBtnRef}
                  type="button"
                  onClick={closeWindow}
                  aria-label={`Tutup jendela ${activeFolder.title}`}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-console-paper transition-colors hover:bg-console-paper/15"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Meta Sub-bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface px-4 py-2 font-mono text-xs text-ink-secondary tabular-nums">
                <span>{activeFolder.subtitle || 'Arsip Pribadi'}</span>
                <span>Diperbarui: {activeFolder.updatedAt || '[Tanggal]'} · Esc untuk tutup</span>
              </div>

              {/* Window Body */}
              <div className="overflow-y-auto p-4 sm:p-6">
                {Array.isArray(activeFolder.body) && (
                  <div className="space-y-4">
                    <h4 className="font-serif text-xl font-medium text-console-ink">
                      {activeFolder.title}
                    </h4>
                    {activeFolder.body.map((paragraph, idx) => (
                      <p
                        key={`${activeFolder.id}-p-${idx}`}
                        className="max-w-[60ch] text-sm leading-relaxed text-console-ink sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {Array.isArray(activeFolder.photos) && (
                  <div className="space-y-4">
                    <h4 className="font-serif text-xl font-medium text-console-ink">
                      Kolase Kenangan Pilihan
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {activeFolder.photos.map((photo, idx) => (
                        <figure
                          key={`${photo.fileId || photo.title}-${idx}`}
                          className="overflow-hidden rounded-lg border border-border-strong bg-surface p-2"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-canvas">
                            <DriveImage
                              fileId={photo.fileId}
                              width={560}
                              alt={photo.title || `Foto pilihan ${idx + 1}`}
                              placeholderLabel={photo.title || 'Arsip Foto Drive'}
                            />
                          </div>
                          <figcaption className="mt-2 px-0.5">
                            <p className="font-mono text-[11px] text-ink-secondary tabular-nums">
                              {photo.date || '[Tanggal]'}
                            </p>
                            <p className="font-serif text-sm font-medium leading-snug text-console-ink">
                              {photo.title}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-secondary">
                              {photo.caption || '[Cerita Singkat]'}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Back Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-console-paper/15 pt-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-console-paper/30 bg-transparent px-4 py-2 text-sm font-medium text-console-paper transition-colors hover:bg-console-paper/10"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Kembali ke Hub</span>
        </button>

        <span className="font-mono text-xs text-console-paper/75">
          Tekan Esc untuk menutup jendela arsip
        </span>
      </div>
    </div>
  )
}
