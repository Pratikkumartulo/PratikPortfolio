import { profile } from '../data/profile'

// Renders only the links that are configured.
export default function Socials() {
  const items = [
    profile.email && { label: 'Email', href: `mailto:${profile.email}` },
    profile.github && { label: 'GitHub', href: profile.github },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin },
  ].filter(Boolean)
  if (!items.length) return <p className="muted">Links not configured yet</p>
  return (
    <ul className="socials">
      {items.map((i) => (
        <li key={i.label}><a href={i.href} {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{i.label}</a></li>
      ))}
    </ul>
  )
}
