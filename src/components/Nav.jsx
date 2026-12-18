import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { NAV_LINKS, CHAPTERS } from '../data/content'
import { scrollToId, lockScroll, unlockScroll } from '../lib/scroll'
import { useActiveSection } from '../hooks/useActiveSection'
import Button from './ui/Button'

const IDS = CHAPTERS.map((c) => c.id)
// nav items that don't have their own section map to the nearest one
const navActive = (id) => (id === 'itinerary' ? 'experiences' : id === 'gallery' ? 'journal' : id === 'begin' ? 'journal' : id)

function Logo({ onClick }) {
  return (
    <a
      href="#home"
      onClick={(e) => { e.preventDefault(); onClick?.(); scrollToId('home') }}
      className="flex items-center gap-2.5 font-display text-[1.45rem] font-medium tracking-[0.12em] text-pearl"
      aria-label="ÉTOILE — back to top"
    >
      <Star size={16} className="fill-coral text-coral" strokeWidth={0} />
      ÉTOILE
    </a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = navActive(useActiveSection(IDS))

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    lockScroll()
    const key = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', key)
    return () => { unlockScroll(); window.removeEventListener('keydown', key) }
  }, [open])

  const go = (id) => {
    setOpen(false)
    // let the overlay release the scroll lock before moving
    setTimeout(() => scrollToId(id), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${
          scrolled || open ? 'border-b border-pearl/10 bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary" className={`wrap flex items-center justify-between transition-[height] duration-500 ${scrolled ? 'h-16' : 'h-20'}`}>
          <Logo onClick={() => setOpen(false)} />

          <LayoutGroup>
            <ul className="hidden items-center gap-9 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => { e.preventDefault(); scrollToId(l.id) }}
                    aria-current={active === l.id ? 'true' : undefined}
                    className={`relative block py-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${active === l.id ? 'text-pearl' : 'text-pearl/60 hover:text-pearl'}`}
                  >
                    {l.label}
                    {active === l.id && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-coral" />}
                  </a>
                </li>
              ))}
            </ul>
          </LayoutGroup>

          <div className="flex items-center gap-3">
            <Button to="destinations" className="hidden !min-h-10 !px-5 lg:inline-flex">Explore</Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative -mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
            >
              <motion.span animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="absolute h-px w-6 bg-pearl" />
              <motion.span animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="absolute h-px w-6 bg-pearl" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-[var(--pad)] pb-10 pt-28"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => { e.preventDefault(); go(l.id) }}
                    className="flex items-baseline gap-4 border-b border-pearl/10 py-4 font-display text-[clamp(2.2rem,10vw,3.4rem)] leading-none text-pearl"
                  >
                    <span className="eyebrow w-6 text-coral">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.65 } }}
              exit={{ opacity: 0 }}
              className="mt-10 flex flex-col gap-5"
            >
              <Button to="itinerary" arrow onClick={() => setOpen(false)} className="w-full">See the 3-day plan</Button>
              <p className="eyebrow text-pearl/50">Paris, beyond the ordinary.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
