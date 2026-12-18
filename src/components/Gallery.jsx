import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { CREDITS, GALLERY, imgSrc, imgSet } from '../data/content'
import { lockScroll, unlockScroll } from '../lib/scroll'
import SectionLabel from './ui/SectionLabel'
import SplitLines from './ui/SplitLines'

const credit = (key) => CREDITS.find((c) => c.key === key)

function Lightbox({ index, onClose, onStep }) {
  const g = GALLERY[index]
  const c = credit(g.key)

  useEffect(() => {
    lockScroll()
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', key)
    return () => { unlockScroll(); window.removeEventListener('keydown', key) }
  }, [onClose, onStep])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${g.caption} — enlarged photograph`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="eyebrow text-pearl/60 tabular-nums"><span className="text-coral">{String(index + 1).padStart(2, '0')}</span> / {String(GALLERY.length).padStart(2, '0')}</p>
        <button autoFocus onClick={onClose} aria-label="Close photograph" className="flex h-12 w-12 items-center justify-center rounded-full border border-pearl/30 text-pearl transition hover:border-coral hover:bg-coral hover:text-ink">
          <X size={20} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={g.key}
            src={imgSrc(g.key, 1600)}
            srcSet={imgSet(g.key)}
            sizes="100vw"
            alt={g.caption}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 80) onStep(i.offset.x < 0 ? 1 : -1) }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full cursor-grab object-contain shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] active:cursor-grabbing"
          />
        </AnimatePresence>
        {[-1, 1].map((d) => (
          <button
            key={d}
            onClick={(e) => { e.stopPropagation(); onStep(d) }}
            aria-label={d < 0 ? 'Previous photograph' : 'Next photograph'}
            className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-pearl/30 text-pearl transition hover:border-coral hover:bg-coral hover:text-ink sm:flex ${d < 0 ? 'left-5' : 'right-5'}`}
          >
            {d < 0 ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-1 px-5 py-5 text-center sm:py-7" onClick={(e) => e.stopPropagation()}>
        <p className="display text-xl sm:text-2xl">{g.caption}</p>
        {c && (
          <p className="text-[0.72rem] tracking-wide text-pearl/55">
            Photo: <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline decoration-coral underline-offset-4 hover:text-pearl">{c.author}</a> · {c.licence} · Wikimedia Commons
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + GALLERY.length) % GALLERY.length)), [])

  return (
    <section id="gallery" className="relative border-t border-pearl/10 bg-ink py-[clamp(6rem,12vw,10rem)]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionLabel n="05">Gallery</SectionLabel>
            <SplitLines lines={['Paris,', 'in frames.']} className="display mt-8 text-[clamp(3.2rem,8vw,8rem)] uppercase leading-[0.92]" />
          </div>
          <p className="max-w-xs text-[0.98rem] leading-relaxed text-pearl/65">Tap any photograph to see it full size. Blue hours, gilded roofs and one very good table.</p>
        </div>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid auto-rows-[38vw] grid-cols-2 gap-2.5 sm:gap-3 lg:auto-rows-[clamp(130px,13.4vw,200px)] lg:grid-cols-12 lg:gap-4">
          {GALLERY.map((g, i) => (
            <motion.button
              key={g.key}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge: ${g.caption}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 1, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden bg-pearl/5 text-left ${g.area}`}
            >
              <img
                src={imgSrc(g.key, 800)}
                srcSet={imgSet(g.key)}
                sizes="(min-width: 1024px) 34vw, 50vw"
                alt=""
                loading="lazy"
                decoding="async"
                style={{ objectPosition: g.pos }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.1]"
              />
              <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(16,28,53,0.85))] opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-lg:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4 lg:translate-y-3 lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                <span className="text-[0.62rem] font-medium uppercase leading-snug tracking-[0.16em] text-pearl sm:text-[0.68rem]">{g.caption}</span>
                <Maximize2 size={14} className="shrink-0 text-coral" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox key="lb" index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  )
}
