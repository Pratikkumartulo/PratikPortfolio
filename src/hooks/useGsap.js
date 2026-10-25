import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../utils/animations'

// Runs fn(scopeEl, { reduced }) in a gsap.context. All tweens and ScrollTriggers
// created inside are reverted on unmount, which makes Strict Mode double-runs safe.
export function useGsap(fn, deps = []) {
  const scope = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => fn(scope.current, { reduced: reducedMotion() }), scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return scope
}
