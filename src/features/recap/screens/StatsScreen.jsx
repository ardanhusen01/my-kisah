import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, IdCard, Sparkles } from 'lucide-react'

const FALLBACK_PLAYERS = {
  ocil: {
    key: 'ocil',
    name: 'OCIL',
    playerId: 'P1-OCIL-2026',
    avatar: './assets/chars/ocil.webp',
    role: '[Role OCIL]',
    tagline: '[Cerita Singkat]',
    stats: [
      { label: 'Clinginess', value: 88, note: '[Catatan Singkat]' },
      { label: 'Jealousy', value: 72, note: '[Catatan Singkat]' },
      { label: 'Communication', value: 94, note: '[Catatan Singkat]' },
      { label: 'Patience', value: 85, note: '[Catatan Singkat]' },
      { label: 'Overthinking', value: 78, note: '[Catatan Singkat]' },
    ],
  },
  ungil: {
    key: 'ungil',
    name: 'UNGIL',
    playerId: 'P2-UNGIL-2026',
    avatar: './assets/chars/ungil.webp',
    role: '[Role UNGIL]',
    tagline: '[Cerita Singkat]',
    stats: [
      { label: 'Clinginess', value: 82, note: '[Catatan Singkat]' },
      { label: 'Jealousy', value: 68, note: '[Catatan Singkat]' },
      { label: 'Communication', value: 90, note: '[Catatan Singkat]' },
      { label: 'Patience', value: 92, note: '[Catatan Singkat]' },
      { label: 'Overthinking', value: 74, note: '[Catatan Singkat]' },
    ],
  },
}

const TAB_ORDER = ['ocil', 'ungil']

export default function StatsScreen({ players, onBack }) {
  const prefersReducedMotion = useReducedMotion()
  const [activeKey, setActiveKey] = useState('ocil')

  const playerMap = {
    ocil: players?.ocil ?? FALLBACK_PLAYERS.ocil,
    ungil: players?.ungil ?? FALLBACK_PLAYERS.ungil,
  }
  const activePlayer = playerMap[activeKey] ?? playerMap.ocil
  const isOcil = activeKey === 'ocil'

  const handleTabKeyDown = (event, currentIndex) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      const nextIndex =
        event.key === 'ArrowRight'
          ? (currentIndex + 1) % TAB_ORDER.length
          : (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length
      const nextKey = TAB_ORDER[nextIndex]
      setActiveKey(nextKey)
      document.getElementById(`stats-tab-${nextKey}`)?.focus()
    }
  }

  return (
    <div className="flex min-h-[470px] flex-col gap-5 rounded-2xl bg-console-screen px-4 py-6 text-[#F7F2EA] sm:min-h-[520px] sm:px-6 sm:py-7">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#FAF6F0] sm:text-3xl">
            Player Stats
          </h2>
          <p className="mt-0.5 text-xs text-[#E3D9CC] sm:text-sm">
            Profil karakter dan atribut kebersamaan 2026
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#FAF6F0]/30 bg-[#FAF6F0]/10 px-4 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B769]"
        >
          <ArrowLeft className="h-4 w-4 text-[#E5B769]" strokeWidth={1.75} aria-hidden="true" />
          <span>Kembali ke Hub</span>
        </button>
      </div>

      {/* Interactive Player Tabs */}
      <div
        role="tablist"
        aria-label="Pilih profil karakter"
        className="grid grid-cols-2 gap-2.5 sm:max-w-[340px]"
      >
        {TAB_ORDER.map((key, index) => {
          const item = playerMap[key]
          const selected = activeKey === key

          return (
            <button
              key={key}
              id={`stats-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`stats-panel-${key}`}
              onClick={() => setActiveKey(key)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`relative inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-sans text-sm font-bold tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B769] ${
                selected
                  ? 'border-2 border-console-ink bg-console-paper text-console-ink shadow-[0_3px_0_0_rgba(18,13,22,0.45)]'
                  : 'border border-[#FAF6F0]/22 bg-[#352C3D] text-[#E3D9CC] hover:bg-[#41374B]'
              }`}
            >
              <span>{item.name}</span>
              {selected && (
                <span
                  aria-hidden="true"
                  className={`absolute right-3 bottom-1 left-3 h-1 rounded-full ${
                    key === 'ocil' ? 'bg-console-rose' : 'bg-[#B5654D]'
                  }`}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Warm Paper Profile Card */}
      <AnimatePresence mode="wait">
        <motion.section
          key={activePlayer.key}
          id={`stats-panel-${activePlayer.key}`}
          role="tabpanel"
          aria-labelledby={`stats-tab-${activePlayer.key}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="rounded-2xl border-2 border-console-ink bg-console-paper p-5 text-console-ink shadow-[0_6px_0_0_rgba(18,13,22,0.42)] sm:p-6"
        >
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            {/* Character Portrait Column */}
            <div className="md:col-span-4">
              <div
                className={`relative flex flex-col items-center justify-end overflow-hidden rounded-xl border px-4 pt-5 pb-3 ${
                  isOcil
                    ? 'border-[#E7C2CA] bg-[#F8EAEB]'
                    : 'border-[#E3D9CC] bg-[#F3ECE2]'
                }`}
              >
                <img
                  src={activePlayer.avatar}
                  alt={`Potret lengkap ${activePlayer.name}`}
                  className="h-48 w-auto object-contain drop-shadow-[0_8px_12px_rgba(43,36,30,0.16)] sm:h-56"
                />
                <div className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#E3D9CC] bg-console-paper px-2.5 py-1.5 font-mono text-xs text-console-ink tabular-nums">
                  <IdCard
                    className="h-3.5 w-3.5 shrink-0 text-[#9C513B]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{activePlayer.playerId}</span>
                </div>
              </div>
            </div>

            {/* Identity + 5 Animated Stat Bars */}
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E3D9CC] pb-3.5">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-console-ink sm:text-3xl">
                    {activePlayer.name}
                  </h3>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9C513B]">
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{activePlayer.role}</span>
                  </p>
                </div>
              </div>

              <p className="mt-3 font-serif text-sm italic leading-relaxed text-[#6B5E52] sm:text-base">
                {activePlayer.tagline}
              </p>

              {/* 5 Horizontal Stat Bars */}
              <ul className="mt-4 space-y-3.5" aria-label={`Statistik ${activePlayer.name}`}>
                {(activePlayer.stats ?? []).map((stat, index) => {
                  const clampedValue = Math.max(0, Math.min(100, Number(stat.value) || 0))

                  return (
                    <li key={stat.label}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-console-ink">
                          {stat.label}
                        </span>
                        <span className="font-mono text-xs font-semibold text-console-ink tabular-nums">
                          {clampedValue}%
                        </span>
                      </div>

                      <div
                        role="progressbar"
                        aria-label={stat.label}
                        aria-valuenow={clampedValue}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full border border-[#D1C4B2] bg-[#ECE3D6]"
                      >
                        <motion.div
                          initial={prefersReducedMotion ? { width: `${clampedValue}%` } : { width: '0%' }}
                          animate={{ width: `${clampedValue}%` }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.65,
                            delay: prefersReducedMotion ? 0 : index * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full ${
                            isOcil ? 'bg-console-rose' : 'bg-[#B5654D]'
                          }`}
                        />
                      </div>

                      {stat.note && (
                        <p className="mt-1 text-xs text-[#6B5E52]">{stat.note}</p>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>
    </div>
  )
}
