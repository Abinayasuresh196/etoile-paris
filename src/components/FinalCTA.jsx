import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { lockScroll, unlockScroll, scrollToId } from '../lib/scroll'
import SplitLines from './ui/SplitLines'
import Button from './ui/Button'

// Official sites for the three things that sell out
const BOOK = [
  { n: '01', name: 'Eiffel Tower summit', note: 'Pick a sunset slot, book early.', href: 'https://www.toureiffel.paris/en' },
  { n: '02', name: 'Louvre timed entry', note: 'Closed Tuesdays. Reserve a time.', href: 'https://www.louvre.fr/en' },
  { n: '03', name: 'Seine cruise & city guide', note: 'The official Paris visitor site.', href: 'https://parisjetaime.com/eng' },
]

function Journey({ onClose }) {
  useEffect(() => {
    lockScroll()
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    return () => { unlockScroll(); window.removeEventListener('keydown', key) }
  }, [onClose])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto bg-pearl p-7 text-ink shadow-2xl sm:p-12"
      >
        <button autoFocus onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition hover:border-coral hover:bg-coral">
          <X size={18} />
        </button>
        <p className="eyebrow text-coral">Step one</p>
        <h3 id="journey-title" className="display mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[1.02]">Book the three that sell out.</h3>
        <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ink/70">Everything else in Paris rewards wandering. These links open the official sites in a new tab.</p>

        <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
          {BOOK.map((b) => (
            <li key={b.n}>
              <a href={b.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-5 transition-colors hover:text-coral">
                <span className="display text-2xl text-coral">{b.n}</span>
                <span className="flex-1">
                  <span className="block font-display text-xl">{b.name}</span>
                  <span className="mt-1 block text-[0.88rem] text-ink/60">{b.note}</span>
                </span>
                <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button variant="primary" arrow onClick={() => { onClose(); setTimeout(() => scrollToId('itinerary'), 450) }}>See the 3-day plan</Button>
          <Button variant="ghost" onClick={onClose} className="!text-ink !border-ink/30">Not yet</Button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function FinalCTA() {
  const [open, setOpen] = useState(false)
  // deterministic "city lights" along the lower part of the photograph
  const lights = useMemo(
    () => Array.from({ length: 30 }, (_, i) => {
      const r = (n) => { const x = Math.sin(i * 91.7 + n * 13.1) * 10000; return x - Math.floor(x) }
      return { x: 6 + r(1) * 88, y: 52 + r(2) * 30, s: 3 + r(3) * 5, d: 2.2 + r(4) * 3.5, delay: r(5) * 4, c: r(6) > 0.82 }
    }),
    [],
  )

  return (
    <section id="begin" className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink text-center">
      <div aria-hidden className="absolute inset-0 -z-20">
        <img src="/images/pontdesarts-1600.webp" srcSet="/images/pontdesarts-800.webp 800w, /images/pontdesarts-1600.webp 1600w" sizes="100vw" alt="" loading="lazy" decoding="async" className="kenburns h-full w-full object-cover object-[50%_45%]" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(16,28,53,0.96),rgba(16,28,53,0.55)_40%,rgba(16,28,53,0.72)_70%,rgba(16,28,53,0.98))]" />
      {/* drifting light + twinkling city lights */}
      <div aria-hidden className="beam absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-1/4 top-0 h-full w-[60%] -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,91,95,0.10),transparent)]" style={{ animation: 'sweep 16s ease-in-out infinite alternate' }} />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10">
        {lights.map((l, i) => (
          <span key={i} className="twinkle absolute rounded-full" style={{ left: `${l.x}%`, top: `${l.y}%`, width: l.s, height: l.s, background: l.c ? '#ff5b5f' : '#f6f2e9', boxShadow: `0 0 ${l.s * 4}px ${l.s}px ${l.c ? 'rgba(255,91,95,0.55)' : 'rgba(246,242,233,0.4)'}`, '--d': `${l.d}s`, '--delay': `${l.delay}s` }} />
        ))}
      </div>

      <div className="wrap relative py-32">
        <p className="eyebrow mb-8 text-pearl/70">The last page of the guide <span className="mx-2 text-coral">·</span> the first of your trip</p>
        <SplitLines
          lines={['Your Paris story', 'starts here.']}
          as="h2"
          className="display mx-auto max-w-[16ch] text-[clamp(3rem,9.2vw,9.5rem)] uppercase leading-[0.95] sm:max-w-none"
        />
        <p className="mx-auto mt-8 max-w-lg text-[clamp(1rem,1.6vw,1.2rem)] leading-relaxed text-pearl/80">
          Some journeys stay with you forever. Let Paris be one of them.
        </p>
        <div className="mt-12 flex justify-center">
          <Button arrow onClick={() => setOpen(true)} className="!min-h-14 !px-10">Begin your journey</Button>
        </div>
      </div>

      <AnimatePresence>{open && <Journey key="j" onClose={() => setOpen(false)} />}</AnimatePresence>
    </section>
  )
}
