import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

export default function TypingLine() {
  const words = profile.typing
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [text, setText] = useState(reduced ? words[0] : '')

  useEffect(() => {
    if (reduced) return
    let w = 0, i = 0, deleting = false, t
    const tick = () => {
      const word = words[w]
      i += deleting ? -1 : 1
      setText(word.slice(0, i))
      let delay = deleting ? 35 : 75
      if (!deleting && i === word.length) { deleting = true; delay = 1600 }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350 }
      t = setTimeout(tick, delay)
    }
    t = setTimeout(tick, 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <p className="typing hero__fade">
      <span className="sr-only">Interested in {words.join(', ')}.</span>
      <span aria-hidden="true">Exploring {text}<i className="typing__caret" /></span>
    </p>
  )
}