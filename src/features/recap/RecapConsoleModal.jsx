import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Home,
  LayoutGrid,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { useAudio } from '../../context/AudioContext.jsx'
import { RECAP_GAME_DATA } from '../../data/recapGame.js'
import EndingScreen from './screens/EndingScreen.jsx'
import HubScreen from './screens/HubScreen.jsx'
import LoadingScreen from './screens/LoadingScreen.jsx'
import MissionsScreen from './screens/MissionsScreen.jsx'
import SecretDataScreen from './screens/SecretDataScreen.jsx'
import SoundtrackScreen from './screens/SoundtrackScreen.jsx'
import StatsScreen from './screens/StatsScreen.jsx'
import StoryScreen from './screens/StoryScreen.jsx'
import TitleScreen from './screens/TitleScreen.jsx'

const STORAGE_KEY = 'my-kisah-missions-v1'

const SCREEN_BREADCRUMBS = {
  title: 'TITLE SCREEN',
  loading: 'MEMUAT CERITA',
  hub: 'MAIN HUB',
  stats: 'PLAYER STATS',
  story: 'MAIN STORY',
  missions: 'CO-OP MISSIONS',
  secret: 'SECRET DATA',
  soundtrack: 'LOVE SOUNDTRACK',
  ending: 'ENDING CHAPTER',
}

const SUB_SCREENS = new Set([
  'stats',
  'story',
  'missions',
  'secret',
  'soundtrack',
  'ending',
])

function loadSavedMissionIds(validIds) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id) => typeof id === 'string' && validIds.has(id))
  } catch {
    return []
  }
}

function saveMissionIds(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Ignore storage quota / private-browsing errors cleanly
  }
}

function RecapConsoleDialog({ onClose }) {
  const prefersReducedMotion = useReducedMotion()
  const dialogTitleId = useId()
  const closeButtonRef = useRef(null)
  const screenBodyRef = useRef(null)

  const { isPlaying, isMuted, togglePlay, toggleMute } = useAudio()

  const allQuests = useMemo(
    () => [
      ...(RECAP_GAME_DATA.missions?.mainQuests ?? []),
      ...(RECAP_GAME_DATA.missions?.sideQuests ?? []),
    ],
    [],
  )
  const validMissionIds = useMemo(
    () => new Set(allQuests.map((q) => q.id)),
    [allQuests],
  )

  const [screen, setScreen] = useState('title')
  const [secretWindowOpen, setSecretWindowOpen] = useState(false)
  const [completedMissionIds, setCompletedMissionIds] = useState(() =>
    loadSavedMissionIds(validMissionIds),
  )

  const { expPercent, unlocked } = useMemo(() => {
    const targetExp = RECAP_GAME_DATA.missions?.targetExp ?? 10000
    const completedSet = new Set(completedMissionIds)
    let exp = 0
    for (const quest of allQuests) {
      if (completedSet.has(quest.id)) {
        exp += Number(quest.exp) || 0
      }
    }
    return {
      expPercent: Math.min(
        100,
        targetExp > 0 ? Math.round((exp / targetExp) * 100) : 0,
      ),
      unlocked: exp >= targetExp,
    }
  }, [allQuests, completedMissionIds])

  // Body scroll lock with clean restoration
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Focus close button on mount and restore previous focus on close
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

  // Esc closes console cleanly unless an inner Secret archive window is open
  useEffect(() => {
    if (secretWindowOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [secretWindowOpen, onClose])

  // Reset inner screen scroll on screen transition
  useEffect(() => {
    screenBodyRef.current?.scrollTo({ top: 0 })
  }, [screen])

  const handleToggleMission = useCallback((missionId) => {
    setCompletedMissionIds((prev) => {
      const next = prev.includes(missionId)
        ? prev.filter((id) => id !== missionId)
        : [...prev, missionId]
      saveMissionIds(next)
      return next
    })
  }, [])

  const handleNavigate = useCallback((nextScreen) => {
    setSecretWindowOpen(false)
    setScreen(nextScreen)
  }, [])

  const handleBackToHub = useCallback(() => {
    setSecretWindowOpen(false)
    if (SUB_SCREENS.has(screen)) {
      setScreen('hub')
    } else if (screen === 'hub') {
      setScreen('title')
    }
  }, [screen])

  const handleHomeButton = useCallback(() => {
    setSecretWindowOpen(false)
    if (SUB_SCREENS.has(screen)) {
      setScreen('hub')
    } else {
      setScreen('title')
    }
  }, [screen])

  const isSubScreen = SUB_SCREENS.has(screen)
  const canGoBack = isSubScreen || screen === 'hub'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={dialogTitleId}
      onClick={(event) => {
        if (event.target === event.currentTarget && !secretWindowOpen) {
          onClose()
        }
      }}
      className="recap-scope fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden bg-[#1D1722]/85 p-2 backdrop-blur-xs sm:p-4 lg:p-6"
    >
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 12 }
        }
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="w-full max-w-[1120px]"
      >
        <h2 id={dialogTitleId} className="sr-only">
          Kilas Balik 2026 — {RECAP_GAME_DATA.title}
        </h2>

        {/* Cozy Blush-Pink Illustrated Console Shell */}
        <div className="rounded-xl border-2 border-console-ink bg-console-shell p-2 shadow-[0_10px_0_0_var(--console-shell-edge),0_24px_48px_rgba(14,10,18,0.5)] sm:p-3 lg:flex lg:items-stretch lg:gap-4 lg:rounded-[28px] lg:p-5">
          {/* Desktop Left Tactile Controls: Illustrated Joystick & Home */}
          <div className="hidden w-24 shrink-0 flex-col items-center justify-between py-4 lg:flex">
            <div className="flex flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex h-2.5 w-2.5 rounded-full border border-console-ink bg-console-gold"
              />
              <span className="font-mono text-[10px] font-semibold tracking-widest text-console-ink">
                2026
              </span>
            </div>

            {/* Tactile Decorative-Interactive Joystick / Home */}
            <div className="flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={handleHomeButton}
                aria-label={isSubScreen ? 'Kembali ke Main Hub' : 'Kembali ke Title Screen'}
                title={isSubScreen ? 'Ke Main Hub' : 'Ke Title Screen'}
                className="group flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-console-ink bg-console-paper shadow-[0_5px_0_0_var(--console-shell-edge)] transition-transform active:translate-y-0.5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-console-ink bg-surface text-console-ink transition-colors group-hover:bg-console-gold">
                  <Home className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </button>
              <span className="font-mono text-[10px] font-semibold tracking-wider text-console-ink">
                HOME
              </span>
            </div>

            {/* Subtle Illustrated Speaker Vents */}
            <div aria-hidden="true" className="flex flex-col gap-1.5">
              <span className="h-1.5 w-10 rounded-full bg-console-ink/25" />
              <span className="h-1.5 w-10 rounded-full bg-console-ink/25" />
              <span className="h-1.5 w-10 rounded-full bg-console-ink/25" />
            </div>
          </div>

          {/* Center Warm Twilight Screen */}
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-lg border-2 border-console-ink bg-console-screen text-console-paper lg:rounded-xl">
            {/* Top Screen Bar */}
            <header className="flex flex-wrap items-center justify-between gap-2 border-b border-console-paper/15 bg-[#231D29] px-3 py-2 sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-console-gold"
                />
                <span className="truncate font-mono text-xs font-medium tracking-wider text-console-paper">
                  <span className="hidden sm:inline text-console-paper/65">
                    KILAS BALIK 2026 /{' '}
                  </span>
                  <span className="text-console-gold">
                    {SCREEN_BREADCRUMBS[screen] || 'KONSOL'}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Compact Audio Play/Pause */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
                  className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-console-paper/25 bg-console-paper/10 px-2.5 text-xs font-medium text-console-paper transition-colors hover:bg-console-paper/20"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 text-console-gold" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 text-console-gold" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {isPlaying ? 'Jeda' : 'Musik'}
                  </span>
                </button>

                {/* Compact Audio Mute */}
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Nyalakan suara musik' : 'Bisukan suara musik'}
                  aria-pressed={isMuted}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-console-paper/25 bg-console-paper/10 text-console-paper transition-colors hover:bg-console-paper/20"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-console-shell" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-console-paper" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>

                {/* Hub Button when inside sub-screens */}
                {isSubScreen && (
                  <button
                    type="button"
                    onClick={() => handleNavigate('hub')}
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-console-gold/60 bg-console-gold/15 px-3 text-xs font-semibold text-console-gold transition-colors hover:bg-console-gold/25"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Hub</span>
                  </button>
                )}

                {/* Exit Button (>= 44px) */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Keluar dari konsol Kilas Balik 2026"
                  className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm border-2 border-console-ink bg-console-shell px-3 text-xs font-semibold text-console-ink transition-colors hover:bg-[#EAB6BE]"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Keluar</span>
                </button>
              </div>
            </header>

            {/* Inner Screen Stage */}
            <div
              ref={screenBodyRef}
              className="relative flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 min-h-[440px] max-h-[calc(100dvh-7.5rem)] sm:min-h-[500px] sm:max-h-[calc(100dvh-9.5rem)] lg:max-h-[min(740px,calc(100dvh-10rem))]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={screen}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="h-full"
                >
                  {screen === 'title' && (
                    <TitleScreen
                      data={RECAP_GAME_DATA}
                      onStart={() => handleNavigate('loading')}
                    />
                  )}

                  {screen === 'loading' && (
                    <LoadingScreen onComplete={() => handleNavigate('hub')} />
                  )}

                  {screen === 'hub' && (
                    <HubScreen
                      data={RECAP_GAME_DATA}
                      expPercent={expPercent}
                      unlocked={unlocked}
                      onNavigate={handleNavigate}
                      onOpenEnding={() => handleNavigate('ending')}
                    />
                  )}

                  {screen === 'stats' && (
                    <StatsScreen
                      players={RECAP_GAME_DATA.players}
                      onBack={() => handleNavigate('hub')}
                    />
                  )}

                  {screen === 'story' && (
                    <StoryScreen
                      story={RECAP_GAME_DATA.story}
                      onBack={() => handleNavigate('hub')}
                      onComplete={() => handleNavigate('hub')}
                    />
                  )}

                  {screen === 'missions' && (
                    <MissionsScreen
                      missions={RECAP_GAME_DATA.missions}
                      completedIds={completedMissionIds}
                      onToggleMission={handleToggleMission}
                      onBack={() => handleNavigate('hub')}
                      onOpenEnding={() => handleNavigate('ending')}
                    />
                  )}

                  {screen === 'secret' && (
                    <SecretDataScreen
                      folders={RECAP_GAME_DATA.secretFolders}
                      onBack={() => handleNavigate('hub')}
                      onWindowOpenChange={setSecretWindowOpen}
                    />
                  )}

                  {screen === 'soundtrack' && (
                    <SoundtrackScreen onBack={() => handleNavigate('hub')} />
                  )}

                  {screen === 'ending' && (
                    <EndingScreen
                      data={RECAP_GAME_DATA}
                      onRestart={() => handleNavigate('title')}
                      onExit={onClose}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Right Tactile Controls: Round A (Audio) & B (Back to Hub) */}
          <div className="hidden w-24 shrink-0 flex-col items-center justify-between py-4 lg:flex">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-console-ink">
              OCIL · UNGIL
            </span>

            <div className="flex flex-col items-center gap-4">
              {/* Tactile Button A -> Audio Play / Pause */}
              <div className="flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={
                    isPlaying
                      ? 'Tombol A: Jeda musik latar'
                      : 'Tombol A: Putar musik latar'
                  }
                  title="A: Putar / Jeda Musik"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-console-ink bg-console-gold font-mono text-sm font-bold text-console-ink shadow-[0_4px_0_0_var(--console-shell-edge)] transition-transform hover:bg-[#E4B86E] active:translate-y-0.5"
                >
                  A
                </button>
                <span className="font-mono text-[10px] font-semibold text-console-ink">
                  {isPlaying ? 'JEDA' : 'MUSIK'}
                </span>
              </div>

              {/* Tactile Button B -> Back to Hub */}
              <div className="flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleBackToHub}
                  disabled={!canGoBack}
                  aria-label="Tombol B: Kembali ke Hub"
                  title="B: Kembali ke Hub"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-console-ink bg-console-paper font-mono text-sm font-bold text-console-ink shadow-[0_4px_0_0_var(--console-shell-edge)] transition-transform hover:bg-surface active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  B
                </button>
                <span className="font-mono text-[10px] font-semibold text-console-ink">
                  HUB
                </span>
              </div>
            </div>

            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="h-2.5 w-6 rounded-full border border-console-ink bg-console-paper" />
              <span className="h-2.5 w-6 rounded-full border border-console-ink bg-console-paper" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function RecapConsoleModal({ isOpen, onClose }) {
  if (!isOpen || typeof document === 'undefined') {
    return null
  }

  return createPortal(<RecapConsoleDialog onClose={onClose} />, document.body)
}
