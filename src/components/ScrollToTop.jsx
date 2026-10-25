import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToHash } from '../utils/scroll'

// Restores scroll on route change and honours #hash links.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) { setTimeout(() => scrollToHash(hash), 60) }
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
