import { Lightbulb } from 'lucide-react'
import { JOURNAL } from '../data/content'
import SectionLabel from './ui/SectionLabel'
import SplitLines from './ui/SplitLines'
import { motion } from 'framer-motion'

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] } }),
}

export default function Journal() {
  const f = JOURNAL.featured
  return (
    <section id="journal" className="relative bg-pearl py-[clamp(6rem,12vw,10rem)] text-ink">
      <div className="wrap">
        <SectionLabel n="06" tone="ink">Journal</SectionLabel>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <SplitLines lines={['Field notes', 'for first visits.']} className="display text-[clamp(3rem,7.4vw,7.4rem)] uppercase leading-[0.94]" />
        </div>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* the one practical tip */}
          <motion.article
            variants={rise}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            className="relative overflow-hidden bg-ink p-8 text-pearl sm:p-12 lg:col-span-7 lg:p-14"
          >
            <div aria-hidden className="glowpulse absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,91,95,0.45),transparent_65%)]" />
            <p className="eyebrow relative flex items-center gap-3 text-coral">
              <Lightbulb size={16} strokeWidth={2} /> {f.kicker}
            </p>
            <h3 className="display relative mt-8 text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1.05]">{f.title}</h3>
            <p className="relative mt-6 max-w-xl text-[1.02rem] leading-[1.75] text-pearl/75">{f.body}</p>
            <ul className="relative mt-10 flex flex-wrap gap-3">
              {f.list.map((x, i) => (
                <li key={x} className="flex items-center gap-3 rounded-full border border-pearl/25 px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.16em]">
                  <span className="display text-base text-coral">{String(i + 1).padStart(2, '0')}</span>
                  {x}
                </li>
              ))}
            </ul>
          </motion.article>

          <div className="flex flex-col lg:col-span-5">
            {JOURNAL.notes.map((n, i) => (
              <motion.article
                key={n.title}
                custom={i}
                variants={rise}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                className="group flex-1 border-t border-ink/15 py-8 first:border-t-0 first:pt-0 lg:first:pt-1"
              >
                <p className="eyebrow text-[0.64rem] text-coral">{n.kicker}</p>
                <h3 className="display mt-3 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight transition-transform duration-500 group-hover:translate-x-2">{n.title}</h3>
                <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-ink/70">{n.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
