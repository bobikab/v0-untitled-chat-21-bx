'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import { LayoutGrid, Phone, BookOpen, Home, CheckCircle2, Map, Music2, Clapperboard, Trophy } from 'lucide-react'
import { cn } from '@/lib/utils'

type CategoryId =
  | 'all'
  | 'calls'
  | 'knowledge'
  | 'home'
  | 'everyday'
  | 'maps'
  | 'music'
  | 'tv'
  | 'sports'

type Cat = {
  id: CategoryId
  label: string
  icon: React.ElementType
  color: string
  border: string
  glow: string
}

const CATEGORIES: Cat[] = [
  { id: 'all', label: 'All', icon: LayoutGrid, color: 'text-sky-400', border: 'border-sky-300', glow: 'shadow-[0_0_0_6px_rgba(56,189,248,0.15)]' },
  { id: 'calls', label: 'Calls and Texts', icon: Phone, color: 'text-fuchsia-500', border: 'border-fuchsia-300', glow: 'shadow-[0_0_0_6px_rgba(217,70,239,0.15)]' },
  { id: 'knowledge', label: 'Knowledge and Answers', icon: BookOpen, color: 'text-rose-500', border: 'border-rose-300', glow: 'shadow-[0_0_0_6px_rgba(244,63,94,0.15)]' },
  { id: 'home', label: 'Smart Home', icon: Home, color: 'text-emerald-500', border: 'border-emerald-300', glow: 'shadow-[0_0_0_6px_rgba(16,185,129,0.15)]' },
  { id: 'everyday', label: 'Everyday Tasks', icon: CheckCircle2, color: 'text-teal-500', border: 'border-teal-300', glow: 'shadow-[0_0_0_6px_rgba(20,184,166,0.15)]' },
  { id: 'maps', label: 'Navigation and Maps', icon: Map, color: 'text-blue-500', border: 'border-blue-300', glow: 'shadow-[0_0_0_6px_rgba(59,130,246,0.15)]' },
  { id: 'music', label: 'Music and Podcasts', icon: Music2, color: 'text-indigo-500', border: 'border-indigo-300', glow: 'shadow-[0_0_0_6px_rgba(99,102,241,0.15)]' },
  { id: 'tv', label: 'TV and Movies', icon: Clapperboard, color: 'text-purple-500', border: 'border-purple-300', glow: 'shadow-[0_0_0_6px_rgba(168,85,247,0.15)]' },
  { id: 'sports', label: 'Sports', icon: Trophy, color: 'text-cyan-500', border: 'border-cyan-300', glow: 'shadow-[0_0_0_6px_rgba(34,211,238,0.15)]' },
]

type Card = {
  id: string
  cat: Exclude<CategoryId, 'all'>
  title: string
  helper?: string
}

const CARDS: Card[] = [
  { id: 'k1', cat: 'knowledge', title: 'Hey Siri, how do you say “I love you” in French?' },
  { id: 'k2', cat: 'knowledge', title: 'Siri, what can I ask you?' },
  { id: 'k3', cat: 'knowledge', title: 'Siri, how old is Olivia Rodrigo?' },
  { id: 'e1', cat: 'everyday', title: "Siri, what's on my calendar for today?" },
  { id: 'e2', cat: 'everyday', title: 'Siri, where is Julie?' },
  { id: 'e3', cat: 'everyday', title: 'Siri, stop navigating' },
  { id: 'c1', cat: 'calls', title: 'Siri, text Mom my location' },
  { id: 'c2', cat: 'calls', title: 'Siri, call Eliza' },
  { id: 'm1', cat: 'music', title: 'Hey Siri, play Charli XCX' },
  { id: 'm2', cat: 'music', title: 'Siri, I like this song' },
  { id: 'm3', cat: 'music', title: 'Siri, play Radiolab on Overcast' },
  { id: 'm4', cat: 'music', title: 'Siri, Shazam this song' },
  { id: 'h1', cat: 'home', title: 'Hey Siri, set the temperature to 72 degrees' },
  { id: 'h2', cat: 'home', title: 'Siri, make it cooler' },
  { id: 'n1', cat: 'maps', title: 'Hey Siri, get directions to Home Depot' },
  { id: 'n2', cat: 'maps', title: 'Hey Siri, find a gas station' },
  { id: 't1', cat: 'tv', title: 'Siri, kid‑friendly movies' },
  { id: 's1', cat: 'sports', title: 'Hey Siri, college football rankings' },
  { id: 's2', cat: 'sports', title: 'Hey Siri, what NFL games are on?' },
]

// Header animation
const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

// accessibility: reduced-motion hook
function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReduced(m.matches)
    const onChange = () => setPrefersReduced(m.matches)
    m.addEventListener ? m.addEventListener('change', onChange) : m.addListener(onChange)
    return () => (m.removeEventListener ? m.removeEventListener('change', onChange) : m.removeListener(onChange))
  }, [])
  return prefersReduced
}

// full‑bleed continuous marquee row
function MarqueeRow({
  cards,
  reverse = false,
  speed = 55,
}: {
  cards: Card[]
  reverse?: boolean
  speed?: number
}) {
  const prefersReduced = usePrefersReducedMotion()
  if (prefersReduced || cards.length === 0) return null

  const direction = reverse ? -1 : 1

  return (
    <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden">
      <motion.div
        className="flex gap-4 sm:gap-5 will-change-transform"
        initial={{ x: 0 }}
        animate={{ x: [`0%`, `${-50 * direction}%`] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity, repeatType: 'loop' }}
        style={{ width: 'max-content' }}
        aria-hidden="true"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex gap-4 sm:gap-5 px-2">
            {cards.map((card) => {
              const cat = CATEGORIES.find((c) => c.id === card.cat)!
              return (
                <div
                  key={`${dup}-${card.id}`}
                  className={cn(
                    'min-w-[280px] sm:min-w-[320px] max-w-[360px]',
                    'rounded-2xl bg-white text-zinc-900 ring-1 ring-black/5',
                    'shadow-[0_10px_30px_rgba(0,0,0,0.15)] p-5 sm:p-6'
                  )}
                >
                  <div className={cn('h-1 rounded-t-2xl -mt-5 -mx-5 sm:-mx-6 sm:-mt-6', cat.border)} />
                  <p className="text-[11px] sm:text-xs text-zinc-500 mb-1.5">{cat.label}</p>
                  <h3 className={cn('font-semibold leading-tight text-[18px] sm:text-lg', cat.color)}>
                    {card.title}
                  </h3>
                </div>
              )
            })}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function MarqueeStack({ cards }: { cards: Card[] }) {
  return (
    <div className="mt-10 space-y-6">
      <MarqueeRow cards={cards} speed={55} />
      <MarqueeRow cards={cards} speed={65} reverse />
      <MarqueeRow cards={cards} speed={60} />
    </div>
  )
}

export default function BeAllThis() {
  const [active, setActive] = useState<CategoryId>('all')
  const tablistRef = useRef<HTMLDivElement>(null)

  // Keyboard navigation on the category strip
  useEffect(() => {
    const el = tablistRef.current
    if (!el) return
    const tabs = Array.from(el.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
    const handler = (e: KeyboardEvent) => {
      const current = document.activeElement as HTMLElement | null
      const idx = tabs.findIndex((t) => t === current)
      if (idx === -1) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        tabs[(idx + 1) % tabs.length]?.focus()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        tabs[(idx - 1 + tabs.length) % tabs.length]?.focus()
      }
    }
    el.addEventListener('keydown', handler)
    return () => el.removeEventListener('keydown', handler)
  }, [])

  const filtered = useMemo(() => {
    if (active === 'all') return CARDS
    return CARDS.filter((c) => c.cat === active)
  }, [active])

  const gridId = 'be-all-this-grid' // kept for a11y linking from tabs

  return (
    <section className="w-full relative overflow-hidden">
      {/* Deep navy backdrop with subtle vignette */}
      <div className="absolute inset-0 bg-[#0e1b3a]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,0.07),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Header + categories */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="relative mx-auto max-w-[1280px] px-4 sm:px-6 py-20 md:py-28"
      >
        <h2 className="text-center text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
          Siri does all this. <span className="text-white/80">And more.</span>
        </h2>

        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Siri categories"
          className="mt-8 md:mt-10 flex items-stretch justify-center overflow-x-auto gap-4 sm:gap-6 px-1 py-2 scroll-px-4 snap-x snap-mandatory"
        >
          <LayoutGroup id="be-cats">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon
              const isActive = active === cat.id
              return (
                <motion.button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={gridId}
                  tabIndex={0}
                  onClick={() => setActive(cat.id)}
                  className={cn(
                    'snap-start group flex flex-col items-center gap-2 min-w-[72px] text-white/80 focus:outline-none'
                  )}
                >
                  <div className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="active-ring"
                        className={cn('absolute inset-0 rounded-full', cat.glow)}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={cn(
                        'relative h-12 w-12 rounded-full grid place-items-center ring-1 ring-inset transition-all',
                        'bg-white/5 ring-white/10 backdrop-blur-sm',
                        isActive && 'bg-white text-[#0e1b3a] ring-white'
                      )}
                    >
                      <Icon className={cn('h-5 w-5 transition-colors', !isActive && cat.color)} />
                    </span>
                  </div>
                  <span
                    className={cn('text-xs sm:text-[13px] leading-4', isActive ? 'text-white' : 'text-white/75')}
                  >
                    {cat.label}
                  </span>
                </motion.button>
              )
            })}
          </LayoutGroup>
        </div>
      </motion.div>

      {/* Full‑bleed continuous sliding rows ONLY (static grid removed) */}
      <MarqueeStack cards={filtered} />
    </section>
  )
}
