import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'
import { useGsap } from '../hooks/useGsap'
import { gsap } from '../utils/animations'
import { initHoverScramble } from '../utils/scramble'
import { useEffect } from 'react'
import ScrollProgress from '../components/ScrollProgress'

export default function MainLayout() {
  const { pathname } = useLocation()
  useEffect(() => initHoverScramble(), [])
  // Short fade between routes (re-runs on every route change).
  const ref = useGsap((el, { reduced }) => {
    if (!reduced) gsap.from(el, { opacity: 0, y: 12, duration: 0.45, ease: 'power2.out', clearProps: 'all' })
  }, [pathname])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <main id="main" ref={ref}><Outlet /></main>
      <Footer />
    </>
  )
}
