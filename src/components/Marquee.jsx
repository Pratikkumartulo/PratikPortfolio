import { skills } from '../data/skills'

export default function Marquee() {
  const items = skills.flatMap((s) => s.items)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <ul key={k}>{items.map((t) => <li key={t}>{t}</li>)}</ul>
        ))}
      </div>
    </div>
  )
}