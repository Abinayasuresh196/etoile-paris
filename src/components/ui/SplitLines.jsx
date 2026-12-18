import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/scroll'

// Scroll-triggered line reveal. Pass the headline as an array of lines.
export default function SplitLines({ lines, as: Tag = 'h2', className = '', start = 'top 85%', stagger = 0.12, children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const el = ref.current
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('.reveal-line > span'), {
        yPercent: 115,
        rotate: 2,
        duration: 1.25,
        ease: 'expo.out',
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [start, stagger])

  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="reveal-line">
          <span>{l}</span>
        </span>
      ))}
      {children}
    </Tag>
  )
}
