import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Reveal each [data-reveal] element once as it enters the viewport.
export function revealOnScroll(scope) {
  scope.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
  })
}
