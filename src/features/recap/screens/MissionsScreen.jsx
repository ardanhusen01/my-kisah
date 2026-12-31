import { useMemo } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  Check,
  Compass,
  Sparkles,
} from 'lucide-react'

function QuestCard({ quest, isCompleted, onToggle }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isCompleted}
      onClick={() => onToggle(quest.id)}
      className={`group flex min-h-14 w-full cursor-pointer items-start gap-3 rounded-lg border-2 p-3.5 text-left transition-colors ${
        isCompleted
          ? 'border-console-gold bg-[#F6EFE2] text-console-ink'
          : 'border-console-ink bg-console-paper text-console-ink hover:bg-surface'
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border-2 transition-colors ${
          isCompleted
            ? 'border-console-ink bg-console-gold text-console-ink'
            : 'border-console-ink bg-console-paper text-transparent group-hover:bg-surface'
        }`}
      >
        <Check className="h-4 w-4" strokeWidth={2.5} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-2">
          <span
            className={`text-sm font-semibold leading-snug text-console-ink ${
              isCompleted ? 'line-through decoration-console-ink/60' : ''
            }`}
          >
            {quest.title}
          </span>
          <span className="shrink-0 rounded-full border border-console-ink/25 bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-console-ink tabular-nums">
            +{Number(quest.exp || 0).toLocaleString('id-ID')} EXP
          </span>
        </span>
        <span className="mt-1 block text-xs leading-relaxed text-ink-secondary">
          {quest.detail || '[Cerita Singkat]'}
        </span>
      </span>
    </button>
  )
}

export default function MissionsScreen({
  missions,
  completedIds = [],
  onToggleMission,
  onBack,
  onOpenEnding,
}) {
  const prefersReducedMotion = useReducedMotion()

  const mainQuests = useMemo(
    () => (Array.isArray(missions?.mainQuests) ? missions.mainQuests : []),
    [missions],
  )
  const sideQuests = useMemo(
    () => (Array.isArray(missions?.sideQuests) ? missions.sideQuests : []),
    [missions],
  )
  const targetExp = missions?.targetExp ?? 10000

  const completedSet = useMemo(() => new Set(completedIds), [completedIds])

  const { currentExp, completedCount, totalCount } = useMemo(() => {
    const allQuests = [...mainQuests, ...sideQuests]
    let exp = 0
    let done = 0
    for (const q of allQuests) {
      if (completedSet.has(q.id)) {
        exp += Number(q.exp) || 0
        done += 1
      }
    }
    return {
      currentExp: exp,
      completedCount: done,
      totalCount: allQuests.length,
    }
  }, [mainQuests, sideQuests, completedSet])

  const progressPercent = Math.min(
    100,
    targetExp > 0 ? Math.round((currentExp / targetExp) * 100) : 0,
  )
  const isUnlocked = currentExp >= targetExp

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      {/* Relationship Level & EXP Progress Bar */}
      <div className="rounded-xl border-2 border-console-ink bg-console-paper p-4 text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.3)] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-ink-secondary">
              CO-OP MISSIONS · {completedCount}/{totalCount} SELESAI
            </p>
            <h3 className="mt-0.5 font-serif text-xl font-medium text-console-ink sm:text-2xl">
              Relationship Level
            </h3>
          </div>

          <div className="text-right">
            <span className="inline-flex items-center rounded-full border-2 border-console-ink bg-console-gold px-3 py-1 font-mono text-xs font-semibold text-console-ink tabular-nums">
              {currentExp.toLocaleString('id-ID')} /{' '}
              {targetExp.toLocaleString('id-ID')} EXP
            </span>
          </div>
        </div>

        {/* Smooth Animated EXP Bar */}
        <div
          role="progressbar"
          aria-label="Progres EXP Relationship Level"
          aria-valuenow={currentExp}
          aria-valuemin={0}
          aria-valuemax={targetExp}
          className="mt-4 h-4 w-full overflow-hidden rounded-full border-2 border-console-ink bg-surface p-0.5"
        >
          <motion.div
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 120, damping: 20 }
            }
            className="h-full rounded-full bg-console-gold"
          />
        </div>

        <div className="mt-2 flex items-center justify-between font-mono text-xs text-ink-secondary tabular-nums">
          <span>Progres: {progressPercent}%</span>
          <span>
            {isUnlocked
              ? 'Target Tercapai!'
              : `Butuh ${(targetExp - currentExp).toLocaleString('id-ID')} EXP lagi`}
          </span>
        </div>
      </div>

      {/* Celebratory Unlocked Panel */}
      <AnimatePresence initial={false}>
        {isUnlocked && (
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="rounded-xl border-2 border-console-gold bg-[#F6EFE2] p-5 text-console-ink shadow-[0_6px_0_0_rgba(18,14,22,0.35)]"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-console-ink bg-console-gold px-3 py-0.5 font-mono text-xs font-semibold tracking-wider text-console-ink">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {missions?.unlockReward?.badge || 'NEXT STORYLINE UNLOCKED!'}
                  </span>
                </div>
                <h4 className="flex items-center gap-2 font-serif text-xl font-medium text-console-ink">
                  <Award className="h-5 w-5 text-accent-hover" strokeWidth={1.75} aria-hidden="true" />
                  <span>{missions?.unlockReward?.title || 'Bab 2027 Menanti'}</span>
                </h4>
                <p className="max-w-[54ch] text-sm leading-relaxed text-ink-secondary">
                  {missions?.unlockReward?.message ||
                    '[Pesan Kejutan — Terima kasih sudah menyelesaikan seluruh misi tahun pertama bersama.]'}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenEnding}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-console-ink bg-console-shell px-5 py-2.5 text-sm font-semibold text-console-ink transition-colors hover:bg-[#EAB6BE]"
              >
                <span>Buka Ending Bab</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Quest & Side Quest Groups */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Main Quest */}
        <section aria-labelledby="main-quest-heading" className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h4
              id="main-quest-heading"
              className="flex items-center gap-2 font-serif text-lg font-medium text-console-paper"
            >
              <Compass
                className="h-4 w-4 text-console-gold"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Main Quest</span>
            </h4>
            <span className="font-mono text-xs text-console-gold tabular-nums">
              +1.200 EXP / misi
            </span>
          </div>
          <div className="space-y-2.5">
            {mainQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                isCompleted={completedSet.has(quest.id)}
                onToggle={onToggleMission}
              />
            ))}
          </div>
        </section>

        {/* Side Quest */}
        <section aria-labelledby="side-quest-heading" className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h4
              id="side-quest-heading"
              className="flex items-center gap-2 font-serif text-lg font-medium text-console-paper"
            >
              <Bookmark
                className="h-4 w-4 text-console-shell"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Side Quest</span>
            </h4>
            <span className="font-mono text-xs text-console-shell tabular-nums">
              +800 EXP / misi
            </span>
          </div>
          <div className="space-y-2.5">
            {sideQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                isCompleted={completedSet.has(quest.id)}
                onToggle={onToggleMission}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Footer Navigation */}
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
          Progres misi tersimpan otomatis
        </span>
      </div>
    </div>
  )
}
