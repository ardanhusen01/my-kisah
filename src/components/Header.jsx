import { useEffect, useId, useRef, useState } from 'react'
import { Menu, Music, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { useAudio } from '../context/AudioContext.jsx'

const NAV_ITEMS = [
  { id: 'galeri', href: '#galeri', label: 'Galeri Momen' },
  { id: 'tanggal-spesial', href: '#tanggal-spesial', label: 'Tanggal Spesial' },
  { id: 'kilas-balik', href: '#kilas-balik', label: 'Kilas Balik 2026' },
]

export default function Header() {
  const [activeSection, setActiveSection] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [audioHintOpen, setAudioHintOpen] = useState(false)

  const { currentTrack, isPlaying, isMuted, mode, togglePlay, toggleMute } =
    useAudio()

  const hintTimerRef = useRef(null)
  const mobileNavId = useId()

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        } else if (window.scrollY < 240) {
          setActiveSection('')
        }
      },
      {
        rootMargin: '-24% 0px -56% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    )

    elements.forEach((el) => observer.observe(el))

    const handleScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveSection('')
      }
    }

    window.addEventListener('scroll', handleScrollTop, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollTop)
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen && !audioHintOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setAudioHintOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen, audioHintOpen])

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) {
        window.clearTimeout(hintTimerRef.current)
      }
    }
  }, [])

  const showAudioHint = () => {
    setAudioHintOpen(true)
    if (hintTimerRef.current) {
      window.clearTimeout(hintTimerRef.current)
    }
    hintTimerRef.current = window.setTimeout(() => {
      setAudioHintOpen(false)
    }, 4500)
  }

  const handleTogglePlay = () => {
    togglePlay()
    showAudioHint()
  }

  const handleToggleMute = () => {
    toggleMute()
    showAudioHint()
  }

  const audioStatusLabel = isMuted
    ? 'Suara dibisukan'
    : isPlaying
      ? 'Sedang diputar'
      : 'Audio dijeda'

  const audioModeLabel = mode === 'mp3' ? 'MP3' : 'Melodi Hangat'

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 shrink-0 items-center rounded-sm px-1 font-serif text-xl font-medium tracking-tight whitespace-nowrap text-ink transition-colors hover:text-accent"
        >
          My Kisah
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap transition-colors lg:px-4 ${
                  isActive
                    ? 'bg-surface text-ink'
                    : 'text-ink-secondary hover:bg-surface/70 hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-accent lg:inset-x-4"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="relative flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Kontrol musik latar"
            className="inline-flex items-center rounded-full border border-border-subtle bg-surface p-0.5"
          >
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
              className={`inline-flex h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                isPlaying
                  ? 'bg-accent-hover text-white hover:bg-[#84412E]'
                  : 'text-ink hover:bg-surface-hover'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              ) : (
                <Play className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              )}
              <span className="hidden max-w-[9.5rem] truncate font-mono text-xs sm:inline md:hidden lg:inline">
                {isPlaying ? 'Jeda' : currentTrack.title}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-pressed={isMuted}
              aria-label={isMuted ? 'Aktifkan suara musik' : 'Bisukan musik'}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors ${
                isMuted
                  ? 'bg-surface-hover text-accent-hover'
                  : 'text-ink-secondary hover:bg-surface-hover hover:text-ink'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Volume2 className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileNavId}
            aria-label={
              mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-ink transition-colors hover:bg-surface-hover md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>

          {audioHintOpen && (
            <div
              role="status"
              aria-live="polite"
              className="absolute top-[calc(100%+0.625rem)] right-0 z-50 w-[min(17rem,calc(100vw-2rem))] rounded-md border border-border-strong bg-canvas p-3 shadow-[0_12px_28px_-14px_rgba(43,36,30,0.22)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2.5">
                  <Music
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0 space-y-1">
                    <p className="truncate font-mono text-xs font-medium text-ink">
                      {currentTrack.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-secondary">
                      <span>{audioStatusLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                        {audioModeLabel}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAudioHintOpen(false)}
                  aria-label="Tutup info audio"
                  className="-mt-2 -mr-2 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-surface hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id={mobileNavId}
          aria-label="Navigasi seluler"
          className="border-t border-border-subtle bg-canvas px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-sm px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-surface text-ink'
                        : 'text-ink-secondary hover:bg-surface/70 hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-accent"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
