import { useGsap } from '../hooks/useGsap'
import { gsap } from '../utils/animations'

export default function FillText({ text, className = '' }) {
  const ref = useGsap((el, { reduced }) => {
    if (reduced) return
    gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.18 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 55%', scrub: true },
    })
  })
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => <span className="w" key={i}>{w} </span>)}
    </p>
  )
}