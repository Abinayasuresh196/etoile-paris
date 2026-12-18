import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, MapPin } from 'lucide-react'
import { ITINERARY, imgSrc, imgSet } from '../data/content'
import SectionLabel from './ui/SectionLabel'
import SplitLines from './ui/SplitLines'
import Button from './ui/Button'

const ease = [0.16, 1, 0.3, 1]

const planText = () =>
  'ÉTOILE · THREE DAYS IN PARIS\n\n' +
  ITINERARY.map((d) => `DAY ${d.day} — ${d.title}\n` + d.stops.map((s) => `  ${s.time}  ${s.title} (${s.where})`).join('\n')).join('\n\n')

export default function Itinerary() {
  const [idx, setIdx] = useState(0)
  const [copied, setCopied] = useState(false)
  const day = ITINERARY[idx]

  const onKey = useCallback((e) => {
    if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % ITINERARY.length)
    if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + ITINERARY.length) % ITINERARY.length)
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(planText())
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // clipboard blocked: fall back to a download so the button always does something
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([planText()], { type: 'text/plain' }))
      a.download = 'etoile-3-days-in-paris.txt'
      a.click()
    }
  }

  return (
    <section id="itinerary" className="relative bg-ink py-[clamp(6rem,12vw,10rem)]">
      <div className="wrap">
        <SectionLabel n="04">Itinerary</SectionLabel>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <SplitLines lines={['Three days', 'in Paris.']} className="display text-[clamp(3.2rem,8vw,8rem)] uppercase leading-[0.92]" />
          <div className="flex flex-wrap gap-3">
            <Button variant="ghost" onClick={copy} aria-live="polite">
              {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy my plan'}
            </Button>
          </div>
        </div>

        {/* day selector: a horizontal track with a progress line */}
        <div role="tablist" aria-label="Choose a day" onKeyDown={onKey} className="relative mt-16 grid grid-cols-3 gap-2 sm:gap-6">
          <div aria-hidden className="absolute left-[calc(100%/6)] right-[calc(100%/6)] top-[1.15rem] h-px bg-pearl/15">
            <motion.div className="h-full origin-left bg-coral" animate={{ scaleX: idx / (ITINERARY.length - 1) }} transition={{ duration: 0.9, ease }} />
          </div>
          {ITINERARY.map((d, i) => {
            const on = i === idx
            return (
              <button
                key={d.day}
                role="tab"
                id={`tab-${i}`}
                aria-selected={on}
                aria-controls="day-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setIdx(i)}
                className="group relative flex flex-col items-center gap-4 text-center"
              >
                <span className={`relative z-10 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full border text-[0.7rem] font-semibold tracking-wider transition-all duration-500 ${i <= idx ? 'border-coral' : 'border-pearl/25'} ${on ? 'bg-coral text-ink' : 'bg-ink text-pearl/80 group-hover:border-pearl'}`}>
                  {d.day}
                </span>
                <span className="eyebrow hidden text-[0.64rem] text-pearl/50 sm:block">Day {d.day}</span>
                <span className={`display text-[clamp(1.05rem,2.4vw,2rem)] leading-tight transition-colors duration-500 ${on ? 'text-pearl' : 'text-pearl/45 group-hover:text-pearl/80'}`}>{d.title}</span>
              </button>
            )
          })}
        </div>

        {/* panel */}
        <div id="day-panel" role="tabpanel" aria-labelledby={`tab-${idx}`} className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-pearl/5 lg:sticky lg:top-28">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={day.day}
                  initial={{ clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0"
                >
                  <img src={imgSrc(day.cover, 1600)} srcSet={imgSet(day.cover)} sizes="(min-width: 1024px) 40vw, 100vw" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: day.pos }} />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(16,28,53,0.92))]" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <p className="eyebrow text-coral">Day {day.day}</p>
                    <p className="display mt-2 text-3xl leading-tight">{day.title}</p>
                    <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-pearl/80">{day.summary}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.ol
                key={day.day}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}
                className="relative ml-3 border-l-0 pl-10 sm:pl-14"
              >
                {/* line that draws itself */}
                <motion.span
                  aria-hidden
                  variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.3, ease } } }}
                  className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-coral via-pearl/30 to-pearl/10"
                />
                {day.stops.map((s, i) => (
                  <motion.li
                    key={s.time}
                    variants={{ hidden: { opacity: 0, x: 34 }, show: { opacity: 1, x: 0, transition: { duration: 0.9, ease } } }}
                    className={`relative border-b border-pearl/10 last:border-none last:pb-0 ${i === 0 ? 'pb-9' : 'py-9'}`}
                  >
                    <span aria-hidden className={`absolute -left-[2.5rem] h-3 w-3 -translate-x-1/2 rounded-full border-2 border-coral bg-ink sm:-left-[3.5rem] ${i === 0 ? 'top-[0.5rem]' : 'top-[2.9rem]'}`} />
                    <div className="flex flex-col gap-2 sm:flex-row sm:gap-10">
                      <time className="display w-20 shrink-0 text-[1.7rem] leading-none text-coral tabular-nums">{s.time}</time>
                      <div>
                        <h3 className="display text-[clamp(1.4rem,2.4vw,2rem)] leading-tight">{s.title}</h3>
                        <p className="mt-2 max-w-md text-[0.97rem] leading-relaxed text-pearl/70">{s.note}</p>
                        <p className="eyebrow mt-3 flex items-center gap-2 text-[0.62rem] text-pearl/50"><MapPin size={12} className="text-coral" /> {s.where}</p>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </motion.ol>
            </AnimatePresence>

            <div className="mt-12 flex items-center justify-between gap-4 border-t border-pearl/10 pt-8">
              <p className="eyebrow text-pearl/50">Day {day.day} of 03</p>
              <Button onClick={() => setIdx((i) => (i + 1) % ITINERARY.length)} variant="light" arrow>
                {idx === ITINERARY.length - 1 ? 'Back to day 01' : `Next: day ${ITINERARY[idx + 1].day}`}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
