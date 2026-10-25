import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const links = [
  { label: 'Home', to: '/', id: 'top' },
  { label: 'Work', to: '/#work', id: 'work' },
  { label: 'About', to: '/#about', id: 'about' },
  { label: 'Contact', to: '/#contact', id: 'contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [active, setActive] = useState('top')
  const [open, setOpen] = useState(false)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (pathname !== '/') { setActive(pathname.startsWith('/work') ? 'work' : ''); return }
    const ids = links.map((l) => l.id)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [pathname])

  const avail = profile.availability.show
  return (
    <header className="nav">
      <Link to="/" className="wordmark" aria-label={`${profile.name}, home`}>{profile.name}</Link>
      <button className="nav__toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav-links" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
        {links.map((l) => (
          <NavLink key={l.id} to={l.to} className={active === l.id ? 'is-active' : ''}
            onClick={() => pathname === '/' && l.id === 'top' && window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {l.label}
          </NavLink>
        ))}
        {avail
          ? <span className="nav__status"><i />{profile.availability.text}</span>
          : profile.email && <a className="nav__status" href={`mailto:${profile.email}`}>Email me</a>}
      </nav>
    </header>
  )
}
