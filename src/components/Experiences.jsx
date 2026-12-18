import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/scroll'
import { EXPERIENCES } from '../data/content'
import SectionLabel from './ui/SectionLabel'
import SplitLines from './ui/SplitLines'
import MaskImage from './ui/MaskImage'

function Badge() {
  const text = 'LIVE THE PARISIAN WAY · LIVE THE PARISIAN WAY · '
  return (
    <div className="relative hidden h-36 w-36 shrink-0 lg:block" aria-hidden>
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
        <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text fontSize="8.4" letterSpacing="2.4" fill="#101c35" fontFamily="Inter Variable, sans-serif" fontWeight="600">
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-3xl italic text-coral">É</span>
    </div>
  )
}

function Row({ e, i }) {
  const flip = i % 2 === 1
  return (
    <article className="exp-row relative grid items-center gap-y-0 lg:grid-cols-12">
      {/* photograph */}
      <div className={`relative ${flip ? 'lg:order-2 lg:col-span-7 lg:col-start-6' : 'lg:col-span-7'}`}>
        <MaskImage
          name={e.key}
          alt={e.label}
          pos={e.pos}
          direction={flip ? 'right' : 'left'}
          className="aspect-[5/4] w-full sm:aspect-[4/3] lg:aspect-[7/6]"
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
        {/* floating label */}
        <span
          className={`exp-chip absolute top-6 z-10 inline-flex items-center gap-2 rounded-full bg-coral px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-ink shadow-xl ${flip ? 'right-[-0.5rem] lg:right-auto lg:left-[-1.5rem]' : 'left-[-0.5rem] lg:left-auto lg:right-[-1.5rem]'}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          {e.chip}
        </span>
      </div>

      {/* overlapping card */}
      <div className={`exp-card relative z-20 mx-4 -mt-14 sm:mx-10 lg:mx-0 lg:mt-0 ${flip ? 'lg:order-1 lg:col-span-5 lg:col-start-1 lg:-mr-24 lg:row-start-1' : 'lg:col-span-5 lg:-ml-24'}`}>
        <div className="bg-ink p-8 text-pearl shadow-[0_40px_80px_-30px_rgba(16,28,53,0.6)] sm:p-10 lg:p-12">
          <p className="eyebrow flex items-center gap-4 text-coral">
            <span className="display text-4xl not-italic leading-none text-pearl/90">{e.index}</span>
            {e.label}
          </p>
          <h3 className="display mt-6 text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.02]">{e.title}</h3>
          <p className="mt-5 text-[1rem] leading-[1.75] text-pearl/75">{e.body}</p>
        </div>
      </div>
    </article>
  )
}

export default function Experiences() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exp-row').forEach((row) => {
        const st = { trigger: row, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        gsap.fromTo(row.querySelector('.exp-card'), { y: 70 }, { y: -50, ease: 'none', scrollTrigger: st })
        gsap.fromTo(row.querySelector('.exp-chip'), { y: 40 }, { y: -60, ease: 'none', scrollTrigger: st })
        gsap.from(row.querySelector('.exp-card > div'), { opacity: 0, x: 40, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 65%', once: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experiences" ref={root} className="relative overflow-hidden bg-pearl py-[clamp(6rem,12vw,10rem)] text-ink">
      <div className="wrap">
        <div className="flex items-end justify-between gap-10">
          <div>
            <SectionLabel n="03" tone="ink">Experiences</SectionLabel>
            <SplitLines
              lines={['Live the', 'Parisian way.']}
              className="display mt-8 text-[clamp(3.2rem,8vw,8rem)] uppercase leading-[0.92]"
            />
          </div>
          <Badge />
        </div>

        <div className="mt-[clamp(4rem,9vw,8rem)] flex flex-col gap-[clamp(5rem,10vw,9rem)]">
          {EXPERIENCES.map((e, i) => <Row key={e.key} e={e} i={i} />)}
        </div>
      </div>
    </section>
  )
}
