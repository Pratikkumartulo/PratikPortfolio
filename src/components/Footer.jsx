import { profile } from '../data/profile'
import Socials from './Socials'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <Socials />
      <button className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Back to top <span aria-hidden="true">↑</span>
      </button>
    </footer>
  )
}
