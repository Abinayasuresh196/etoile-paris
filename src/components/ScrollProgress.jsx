import { motion, useScroll, useSpring } from 'framer-motion'
import { CHAPTERS } from '../data/content'
import { scrollToId } from '../lib/scroll'
import { useActiveSection } from '../hooks/useActiveSection'

const IDS = CHAPTERS.map((c) => c.id)

// Thin coral bar across the top, plus a chapter rail on wide screens.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })
  const active = useActiveSection(IDS)

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-coral"
      />
      <nav aria-label="Chapters" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex">
        {CHAPTERS.map((c) => {
          const on = active === c.id
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={(e) => { e.preventDefault(); scrollToId(c.id) }}
              aria-label={c.label}
              aria-current={on ? 'true' : undefined}
              className="group flex items-center gap-3"
            >
              <span className={`text-[0.6rem] uppercase tracking-[0.22em] transition-all duration-300 ${on ? 'translate-x-0 text-pearl opacity-100' : 'translate-x-2 text-pearl/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`}>
                {c.label}
              </span>
              <span className={`block h-px transition-all duration-500 ${on ? 'w-8 bg-coral' : 'w-3 bg-pearl/40 group-hover:w-6 group-hover:bg-pearl'}`} />
            </a>
          )
        })}
      </nav>
    </>
  )
}
