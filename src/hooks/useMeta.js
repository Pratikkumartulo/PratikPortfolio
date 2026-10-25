import { useEffect } from 'react'
import { profile } from '../data/profile'

export function useMeta(title, description) {
  useEffect(() => {
    const full = title ? `${title} — ${profile.name}` : `${profile.name} — ${profile.role}`
    document.title = full
    const set = (sel, val) => document.head.querySelector(sel)?.setAttribute('content', val)
    if (description) { set('meta[name="description"]', description); set('meta[property="og:description"]', description) }
    set('meta[property="og:title"]', full)
  }, [title, description])
}
