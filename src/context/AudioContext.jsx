import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { TRACKS } from '../data/music.js'

const AudioContextStore = createContext(null)

const SYNTH_TARGET_GAIN = 0.08
const SYNTH_FILTER_HZ = 1100
const MP3_TARGET_VOLUME = 0.55
const MP3_FADE_MS = 450
const MP3_LOAD_TIMEOUT_MS = 1800

const MOOD_TEMPO_MS = {
  'Warm Music Box': 560,
  'Evening Piano': 720,
  'Linen Waltz': 620,
  'Starlight Lullaby': 800,
}

const MOOD_RELEASE_S = {
  'Warm Music Box': 1.05,
  'Evening Piano': 1.35,
  'Linen Waltz': 1.15,
  'Starlight Lullaby': 1.45,
}

function getWebAudioCtor() {
  if (typeof window === 'undefined') return null
  return window.AudioContext || window.webkitAudioContext || null
}

export function AudioProvider({ children }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [mode, setMode] = useState('synth')

  // Live mirrors for async callbacks & user-gesture handlers without stale closures
  const currentTrackIndexRef = useRef(0)
  const isPlayingRef = useRef(false)
  const isMutedRef = useRef(false)
  const playAttemptIdRef = useRef(0)
  const mountedRef = useRef(true)

  // MP3 engine refs
  const audioElRef = useRef(null)
  const audioCleanupRef = useRef(null)
  const mp3FadeRafRef = useRef(null)
  const mp3FadeFinalizeRef = useRef(null)
  const mp3TimeoutRef = useRef(null)
  const mp3AvailabilityRef = useRef(new Map())

  // Web Audio synth engine refs
  const audioCtxRef = useRef(null)
  const masterGainRef = useRef(null)
  const filterNodeRef = useRef(null)
  const synthIntervalRef = useRef(null)
  const noteStepRef = useRef(0)

  const clearMp3Fade = useCallback((runPendingFinalize = false) => {
    if (mp3FadeRafRef.current !== null) {
      window.cancelAnimationFrame(mp3FadeRafRef.current)
      mp3FadeRafRef.current = null
    }
    if (runPendingFinalize && mp3FadeFinalizeRef.current) {
      const finalize = mp3FadeFinalizeRef.current
      mp3FadeFinalizeRef.current = null
      finalize()
    } else {
      mp3FadeFinalizeRef.current = null
    }
  }, [])

  const clearMp3Timeout = useCallback(() => {
    if (mp3TimeoutRef.current !== null) {
      window.clearTimeout(mp3TimeoutRef.current)
      mp3TimeoutRef.current = null
    }
  }, [])

  const rampMp3Volume = useCallback(
    (audio, targetVolume, durationMs = MP3_FADE_MS, onDone) => {
      clearMp3Fade(true)
      if (!audio) {
        onDone?.()
        return
      }

      const startVolume = audio.volume
      const clampedTarget = Math.max(0, Math.min(1, targetVolume))

      if (durationMs <= 0 || Math.abs(startVolume - clampedTarget) < 0.005) {
        audio.volume = clampedTarget
        onDone?.()
        return
      }

      mp3FadeFinalizeRef.current = onDone || null
      const startTime = performance.now()
      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / durationMs)
        audio.volume = Math.max(
          0,
          Math.min(1, startVolume + (clampedTarget - startVolume) * progress),
        )
        if (progress < 1) {
          mp3FadeRafRef.current = window.requestAnimationFrame(step)
        } else {
          mp3FadeRafRef.current = null
          const done = mp3FadeFinalizeRef.current
          mp3FadeFinalizeRef.current = null
          done?.()
        }
      }

      mp3FadeRafRef.current = window.requestAnimationFrame(step)
    },
    [clearMp3Fade],
  )

  const teardownMp3 = useCallback(
    (fadeOut = false) => {
      clearMp3Timeout()
      clearMp3Fade(true)

      if (audioCleanupRef.current) {
        audioCleanupRef.current()
        audioCleanupRef.current = null
      }

      const audio = audioElRef.current
      if (!audio) return

      audioElRef.current = null

      const finalize = () => {
        try {
          audio.pause()
          audio.removeAttribute('src')
          audio.load()
        } catch {
          // Ignore browser cleanup quirks on detached audio elements
        }
      }

      if (fadeOut && !audio.paused && audio.volume > 0.01) {
        rampMp3Volume(audio, 0, 140, finalize)
      } else {
        finalize()
      }
    },
    [clearMp3Fade, clearMp3Timeout, rampMp3Volume],
  )

  const ensureSynthContext = useCallback(() => {
    const Ctor = getWebAudioCtor()
    if (!Ctor) return null

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      const ctx = new Ctor()
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(SYNTH_FILTER_HZ, ctx.currentTime)
      filter.Q.setValueAtTime(0.7, ctx.currentTime)

      const masterGain = ctx.createGain()
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime)

      filter.connect(masterGain)
      masterGain.connect(ctx.destination)

      audioCtxRef.current = ctx
      filterNodeRef.current = filter
      masterGainRef.current = masterGain
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {})
    }

    return audioCtxRef.current
  }, [])

  const rampSynthMasterGain = useCallback((targetValue, rampSeconds = 0.14) => {
    const ctx = audioCtxRef.current
    const masterGain = masterGainRef.current
    if (!ctx || !masterGain || ctx.state === 'closed') return

    const now = ctx.currentTime
    const safeTarget = Math.max(0.0001, targetValue)
    try {
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setValueAtTime(
        Math.max(0.0001, masterGain.gain.value),
        now,
      )
      masterGain.gain.linearRampToValueAtTime(safeTarget, now + rampSeconds)
    } catch {
      // Ignore scheduling errors if context is closing
    }
  }, [])

  const stopSynth = useCallback(() => {
    if (synthIntervalRef.current !== null) {
      window.clearInterval(synthIntervalRef.current)
      synthIntervalRef.current = null
    }
    rampSynthMasterGain(0.0001, 0.14)
  }, [rampSynthMasterGain])

  const triggerWarmNote = useCallback((freq, mood, stepIndex) => {
    const ctx = audioCtxRef.current
    const filter = filterNodeRef.current
    if (!ctx || !filter || ctx.state !== 'running') return

    const now = ctx.currentTime
    const releaseS = MOOD_RELEASE_S[mood] || 1.2

    const noteGain = ctx.createGain()
    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.linearRampToValueAtTime(0.58, now + 0.045)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + releaseS)
    noteGain.connect(filter)

    // Warm sine fundamental
    const mainOsc = ctx.createOscillator()
    mainOsc.type = 'sine'
    mainOsc.frequency.setValueAtTime(freq, now)
    mainOsc.connect(noteGain)

    // Delicate triangle overtone for music-box / electric-piano shimmer
    const harmonicOsc = ctx.createOscillator()
    const harmonicGain = ctx.createGain()
    harmonicOsc.type = 'triangle'
    harmonicOsc.frequency.setValueAtTime(freq * 2, now)
    harmonicGain.gain.setValueAtTime(0.16, now)
    harmonicOsc.connect(harmonicGain)
    harmonicGain.connect(noteGain)

    // Subtle warm bass pad undertone on every 4th note
    let bassOsc = null
    let bassGain = null
    if (stepIndex % 4 === 0) {
      bassOsc = ctx.createOscillator()
      bassGain = ctx.createGain()
      bassOsc.type = 'sine'
      bassOsc.frequency.setValueAtTime(freq * 0.5, now)
      bassGain.gain.setValueAtTime(0.24, now)
      bassOsc.connect(bassGain)
      bassGain.connect(noteGain)
    }

    const stopAt = now + releaseS + 0.08
    mainOsc.onended = () => {
      try {
        mainOsc.disconnect()
        harmonicOsc.disconnect()
        harmonicGain.disconnect()
        bassOsc?.disconnect()
        bassGain?.disconnect()
        noteGain.disconnect()
      } catch {
        // Ignore already disconnected nodes
      }
    }

    mainOsc.start(now)
    harmonicOsc.start(now)
    bassOsc?.start(now)

    mainOsc.stop(stopAt)
    harmonicOsc.stop(stopAt)
    bassOsc?.stop(stopAt)
  }, [])

  const startSynthForTrack = useCallback(
    (track) => {
      stopSynth()
      const ctx = ensureSynthContext()
      if (!ctx) return

      const notes =
        Array.isArray(track?.notes) && track.notes.length > 0
          ? track.notes
          : [349.23, 440.0, 523.25, 659.25]
      const mood = track?.mood || 'Warm Music Box'
      const tempoMs = MOOD_TEMPO_MS[mood] || 600

      noteStepRef.current = 0
      rampSynthMasterGain(isMutedRef.current ? 0.0001 : SYNTH_TARGET_GAIN, 0.25)

      const playStep = () => {
        if (!mountedRef.current || !isPlayingRef.current) return
        const stepIdx = noteStepRef.current
        const freq = notes[stepIdx % notes.length]
        noteStepRef.current = (stepIdx + 1) % notes.length
        triggerWarmNote(freq, mood, stepIdx)
      }

      if (ctx.state === 'running') {
        playStep()
      } else {
        ctx
          .resume()
          .then(() => {
            if (mountedRef.current && isPlayingRef.current) {
              playStep()
            }
          })
          .catch(() => {})
      }

      synthIntervalRef.current = window.setInterval(playStep, tempoMs)
      if (mountedRef.current) {
        setMode('synth')
      }
    },
    [ensureSynthContext, rampSynthMasterGain, stopSynth, triggerWarmNote],
  )

  const startPlaybackForIndex = useCallback(
    (trackIndex) => {
      const track = TRACKS[trackIndex] || TRACKS[0]
      if (!track) return

      const attemptId = playAttemptIdRef.current + 1
      playAttemptIdRef.current = attemptId

      isPlayingRef.current = true
      setIsPlaying(true)

      // Unlock Web Audio synchronously within the user gesture so fallback is always ready
      ensureSynthContext()

      teardownMp3(false)
      stopSynth()

      const cachedAvailability = mp3AvailabilityRef.current.get(track.src)
      if (cachedAvailability === false || typeof Audio === 'undefined') {
        startSynthForTrack(track)
        return
      }

      const audio = new Audio()
      audio.loop = true
      audio.preload = 'auto'
      audio.volume = 0
      audio.muted = isMutedRef.current
      audioElRef.current = audio

      let settled = false

      const cleanupListeners = () => {
        audio.removeEventListener('error', handleFailure)
        audio.removeEventListener('stalled', handleStalled)
        audio.removeEventListener('canplay', handleCanPlay)
      }
      audioCleanupRef.current = cleanupListeners

      const isCurrentAttempt = () =>
        mountedRef.current &&
        playAttemptIdRef.current === attemptId &&
        isPlayingRef.current

      const handleFailure = () => {
        if (settled) return
        settled = true
        clearMp3Timeout()
        cleanupListeners()
        if (audioCleanupRef.current === cleanupListeners) {
          audioCleanupRef.current = null
        }

        mp3AvailabilityRef.current.set(track.src, false)

        if (audioElRef.current === audio) {
          audioElRef.current = null
        }
        try {
          audio.pause()
          audio.removeAttribute('src')
          audio.load()
        } catch {
          // Ignore cleanup errors
        }

        if (isCurrentAttempt()) {
          startSynthForTrack(track)
        }
      }

      const handleStalled = () => {
        if (audio.readyState < 2) {
          handleFailure()
        }
      }

      const handleCanPlay = () => {
        clearMp3Timeout()
      }

      audio.addEventListener('error', handleFailure)
      audio.addEventListener('stalled', handleStalled)
      audio.addEventListener('canplay', handleCanPlay)

      mp3TimeoutRef.current = window.setTimeout(() => {
        if (!settled && audio.readyState < 2) {
          handleFailure()
        }
      }, MP3_LOAD_TIMEOUT_MS)

      audio.src = track.src

      const playPromise = audio.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (settled) return
            if (!isCurrentAttempt()) {
              settled = true
              clearMp3Timeout()
              cleanupListeners()
              try {
                audio.pause()
              } catch {
                // Ignore
              }
              return
            }

            settled = true
            clearMp3Timeout()
            mp3AvailabilityRef.current.set(track.src, true)
            setMode('mp3')
            rampMp3Volume(
              audio,
              isMutedRef.current ? 0 : MP3_TARGET_VOLUME,
              MP3_FADE_MS,
            )
          })
          .catch(() => {
            handleFailure()
          })
      } else {
        handleFailure()
      }
    },
    [
      clearMp3Timeout,
      ensureSynthContext,
      rampMp3Volume,
      startSynthForTrack,
      stopSynth,
      teardownMp3,
    ],
  )

  const play = useCallback(() => {
    startPlaybackForIndex(currentTrackIndexRef.current)
  }, [startPlaybackForIndex])

  const pause = useCallback(() => {
    playAttemptIdRef.current += 1
    isPlayingRef.current = false
    setIsPlaying(false)
    teardownMp3(true)
    stopSynth()
  }, [stopSynth, teardownMp3])

  const togglePlay = useCallback(() => {
    if (isPlayingRef.current) {
      pause()
    } else {
      play()
    }
  }, [pause, play])

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current
    isMutedRef.current = nextMuted
    setIsMuted(nextMuted)

    const audio = audioElRef.current
    if (audio) {
      if (nextMuted) {
        rampMp3Volume(audio, 0, 120, () => {
          if (isMutedRef.current) {
            audio.muted = true
          }
        })
      } else {
        audio.muted = false
        if (isPlayingRef.current) {
          rampMp3Volume(audio, MP3_TARGET_VOLUME, 180)
        }
      }
    }

    if (isPlayingRef.current && synthIntervalRef.current !== null) {
      rampSynthMasterGain(nextMuted ? 0.0001 : SYNTH_TARGET_GAIN, 0.12)
    } else {
      rampSynthMasterGain(0.0001, 0.12)
    }
  }, [rampMp3Volume, rampSynthMasterGain])

  const resolveTrackIndex = useCallback((indexOrId) => {
    if (typeof indexOrId === 'string') {
      const found = TRACKS.findIndex((t) => t.id === indexOrId)
      return found >= 0 ? found : 0
    }
    if (typeof indexOrId === 'number' && Number.isFinite(indexOrId)) {
      const len = TRACKS.length
      return ((Math.trunc(indexOrId) % len) + len) % len
    }
    return 0
  }, [])

  const selectTrack = useCallback(
    (indexOrId, autoPlay = true) => {
      const nextIndex = resolveTrackIndex(indexOrId)
      currentTrackIndexRef.current = nextIndex
      setCurrentTrackIndex(nextIndex)

      if (autoPlay || isPlayingRef.current) {
        startPlaybackForIndex(nextIndex)
      }
    },
    [resolveTrackIndex, startPlaybackForIndex],
  )

  const nextTrack = useCallback(() => {
    const nextIndex = (currentTrackIndexRef.current + 1) % TRACKS.length
    currentTrackIndexRef.current = nextIndex
    setCurrentTrackIndex(nextIndex)

    if (isPlayingRef.current) {
      startPlaybackForIndex(nextIndex)
    }
  }, [startPlaybackForIndex])

  const prevTrack = useCallback(() => {
    const prevIndex =
      (currentTrackIndexRef.current - 1 + TRACKS.length) % TRACKS.length
    currentTrackIndexRef.current = prevIndex
    setCurrentTrackIndex(prevIndex)

    if (isPlayingRef.current) {
      startPlaybackForIndex(prevIndex)
    }
  }, [startPlaybackForIndex])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      playAttemptIdRef.current += 1
      isPlayingRef.current = false

      clearMp3Timeout()
      clearMp3Fade(true)

      if (audioCleanupRef.current) {
        audioCleanupRef.current()
        audioCleanupRef.current = null
      }

      if (audioElRef.current) {
        try {
          audioElRef.current.pause()
          audioElRef.current.removeAttribute('src')
          audioElRef.current.load()
        } catch {
          // Ignore unmount audio errors
        }
        audioElRef.current = null
      }

      if (synthIntervalRef.current !== null) {
        window.clearInterval(synthIntervalRef.current)
        synthIntervalRef.current = null
      }

      const ctx = audioCtxRef.current
      if (ctx && ctx.state !== 'closed') {
        try {
          filterNodeRef.current?.disconnect()
          masterGainRef.current?.disconnect()
        } catch {
          // Ignore disconnect errors
        }
        ctx.close().catch(() => {})
      }
      audioCtxRef.current = null
      filterNodeRef.current = null
      masterGainRef.current = null
    }
  }, [clearMp3Fade, clearMp3Timeout])

  const currentTrack = TRACKS[currentTrackIndex] || TRACKS[0]

  const value = useMemo(
    () => ({
      tracks: TRACKS,
      currentTrackIndex,
      currentTrack,
      isPlaying,
      isMuted,
      mode,
      togglePlay,
      play,
      pause,
      toggleMute,
      selectTrack,
      nextTrack,
      prevTrack,
    }),
    [
      currentTrackIndex,
      currentTrack,
      isPlaying,
      isMuted,
      mode,
      togglePlay,
      play,
      pause,
      toggleMute,
      selectTrack,
      nextTrack,
      prevTrack,
    ],
  )

  return (
    <AudioContextStore.Provider value={value}>
      {children}
    </AudioContextStore.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAudio() {
  const ctx = useContext(AudioContextStore)
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return ctx
}
