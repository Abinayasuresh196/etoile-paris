// Tiny scroll service: Lenis lives here so any component can call scrollToId()
// and any section can pause scrolling (lightbox, mobile menu).
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
let locks = 0

export const heroState = { progress: 0 } // 0..1 while the hero scrolls away

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initScroll() {
  if (lenis || prefersReducedMotion()) return () => {}
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis && lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis && lenis.destroy()
    lenis = null
  }
}

export function lockScroll() {
  locks += 1
  lenis && lenis.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks === 0) {
    lenis && lenis.start()
    document.documentElement.style.overflow = ''
  }
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (id === 'home') return scrollToTop()
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 })
  else el.scrollIntoView({ behavior: 'auto', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 })
  else window.scrollTo(0, 0)
  history.replaceState(null, '', '#home')
}

export { gsap, ScrollTrigger }
