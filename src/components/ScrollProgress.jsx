import { useLocation } from 'react-router-dom'
import { useGsap } from '../hooks/useGsap'
import { gsap, ScrollTrigger } from '../utils/animations'

export default function ScrollProgress() {
  const { pathname } = useLocation()
  const ref = useGsap((el) => {
    gsap.set(el, { scaleX: 0 })
    gsap.to(el, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
    gsap.delayedCall(0.4, () => ScrollTrigger.refresh()) // page height changes between routes
  }, [pathname])
  return <div ref={ref} className="progress" aria-hidden="true" />
}