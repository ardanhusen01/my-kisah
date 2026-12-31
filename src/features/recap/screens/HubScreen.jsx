import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  FolderHeart,
  Heart,
  ListChecks,
  Radio,
  Star,
  Users,
} from 'lucide-react'

const MENU_ITEMS = [
  {
    id: 'stats',
    code: '01',
    title: 'PLAYER STATS',
    description: 'Profil, peran, dan 5 atribut karakter OCIL & UNGIL',
    icon: Users,
    accentClass: 'bg-[#F8E7EA] text-[#8E3A4B] border-[#E7C2CA]',
  },
  {
    id: 'story',
    code: '02',
    title: 'MAIN STORY',
    description: 'Adegan hutan malam, vinyl kenangan, linimasa & video',
    icon: BookOpen,
    accentClass: 'bg-[#F6EFE2] text-[#7D5720] border-[#DEC99B]',
  },
  {
    id: 'missions',
    code: '03',
    title: 'CO-OP MISSIONS',
    description: 'Checklist misi utama & sampingan menuju 10.000 EXP',
    icon: ListChecks,
    accentClass: 'bg-[#F3ECE2] text-[#9C513B] border-[#DFC9BE]',
  },
  {
    id: 'secret',
    code: '04',
    title: 'SECRET DATA',
    description: '3 folder arsip catatan pribadi & kolase foto pilihan',
    icon: FolderHeart,
    accentClass: 'bg-[#F8E7EA] text-[#8E3A4B] border-[#E7C2CA]',
  },
  {
    id: 'soundtrack',
    code: '05',
    title: 'LOVE SOUNDTRACK',
    description: 'Love Letters Radio — pemutar musik hangat bersama',
    icon: Radio,
    accentClass: 'bg-[#F6EFE2] text-[#7D5720] border-[#DEC99B]',
  },
]

export default function HubScreen({
  data,
  expPercent = 0,
  unlocked = false,
  onNavigate,
  onOpenEnding,
}) {
  const prefersReducedMotion = useReducedMotion()

  const coupleName = data?.hubStatus?.coupleName ?? 'OCIL & UNGIL'
  const levelLabel = data?.hubStatus?.levelLabel ?? 'LV. SOULBOUND'
  const heartCount = Math.max(1, Math.min(5, data?.hubStatus?.hearts ?? 3))
  const starCount = data?.hubStatus?.stars ?? 35
  const safeExp = Math.max(0, Math.min(100, Math.round(expPercent)))

  return (
    <div className="flex min-h-[470px] flex-col justify-between gap-6 rounded-2xl bg-console-screen px-4 py-6 text-[#F7F2EA] sm:min-h-[520px] sm:px-6 sm:py-7">
      {/* Top Status Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FAF6F0]/18 bg-[#352C3D]/95 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3">
          {/* Compact paired character portraits */}
          <div className="flex -space-x-2" aria-hidden="true">
            <span className="flex h-10 w-10 items-start justify-center overflow-hidden rounded-full border-2 border-console-ink bg-console-shell pt-1">
              <img
                src="./assets/chars/ocil.webp"
                alt=""
                className="h-14 w-auto object-cover object-top"
              />
            </span>
            <span className="flex h-10 w-10 items-start justify-center overflow-hidden rounded-full border-2 border-console-ink bg-console-paper pt-1">
              <img
                src="./assets/chars/ungil.webp"
                alt=""
                className="h-14 w-auto object-cover object-top"
              />
            </span>
          </div>

          <div>
            <h2 className="font-serif text-lg font-medium leading-tight text-[#FAF6F0] sm:text-xl">
              {coupleName}
            </h2>
            <p className="font-mono text-xs tracking-wider text-[#E5B769]">
              {levelLabel}
            </p>
          </div>
        </div>

        {/* Hearts, Stars & EXP mini badge */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div
            className="flex items-center gap-1 rounded-full border border-[#FAF6F0]/15 bg-[#2A2330]/80 px-2.5 py-1"
            aria-label={`${heartCount} hati penuh`}
          >
            {Array.from({ length: heartCount }).map((_, idx) => (
              <Heart
                key={idx}
                className="h-3.5 w-3.5 fill-console-rose text-console-rose"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ))}
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-full border border-[#FAF6F0]/15 bg-[#2A2330]/80 px-2.5 py-1 font-mono text-xs text-[#E5B769] tabular-nums"
            aria-label={`${starCount} bintang kenangan`}
          >
            <Star
              className="h-3.5 w-3.5 fill-console-gold text-console-gold"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{starCount}</span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold tabular-nums ${
              unlocked
                ? 'border border-console-ink bg-[#E5B769] text-console-ink'
                : 'border border-[#E5B769]/40 bg-[#FAF6F0]/10 text-[#E5B769]'
            }`}
          >
            {unlocked && (
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{unlocked ? 'EXP 100%' : `EXP ${safeExp}%`}</span>
          </span>
        </div>
      </header>

      {/* 5 Symmetric Menu Doors / Cards */}
      <nav aria-label="Menu utama Kilas Balik 2026" className="my-auto">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {MENU_ITEMS.map((item, idx) => {
            const Icon = item.icon
            const isMissions = item.id === 'missions'

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onNavigate?.(item.id)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                  ease: 'easeOut',
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                whileTap={prefersReducedMotion ? undefined : { y: 1 }}
                className="group flex min-h-[124px] cursor-pointer flex-col justify-between rounded-2xl border-2 border-console-ink bg-console-paper p-4 text-left text-console-ink shadow-[0_4px_0_0_rgba(18,13,22,0.45)] transition-colors hover:bg-[#FFFDF9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B769] sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.accentClass}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <div className="flex items-center gap-1.5">
                    {isMissions && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                          unlocked
                            ? 'border border-console-ink bg-[#E5B769] text-console-ink'
                            : 'border border-[#D1C4B2] bg-[#F3ECE2] text-[#2B241E]'
                        }`}
                      >
                        {unlocked ? 'UNLOCKED' : `${safeExp}%`}
                      </span>
                    )}
                    <span className="font-mono text-xs text-[#6B5E52] tabular-nums">
                      {item.code}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-sm font-bold tracking-wide text-console-ink">
                      {item.title}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#9C513B] transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B5E52]">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            )
          })}
        </div>
      </nav>

      {/* Subtle Bottom Action for Ending Chapter */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF6F0]/15 pt-4">
        <p className="text-xs text-[#E3D9CC]">
          Pilih salah satu pintu untuk menelusuri arsip 2026.
        </p>

        <button
          type="button"
          onClick={onOpenEnding}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5B769]/45 bg-[#FAF6F0]/10 px-4 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B769]"
        >
          <BookMarked
            className="h-4 w-4 text-[#E5B769]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Lihat Akhir Bab</span>
          <ArrowRight className="h-4 w-4 text-[#E5B769]" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </footer>
    </div>
  )
}
