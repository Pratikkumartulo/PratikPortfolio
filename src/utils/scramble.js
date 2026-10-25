const CHARS = '!<>-_\\/[]{}=+*^?#0123456789'
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scramble(el, { duration = 0.6 } = {}) {
  if (!el || reduced()) return
  const final = el.dataset.text || (el.dataset.text = el.textContent)
  cancelAnimationFrame(el._raf)
  const start = performance.now()
  el.classList.add('is-glitching')
  const tick = (now) => {
    const p = Math.min((now - start) / (duration * 1000), 1)
    const settled = Math.floor(p * final.length)
    el.textContent = [...final].map((c, i) =>
      i < settled || c === ' ' ? c : CHARS[Math.floor(Math.random() * CHARS.length)]).join('')
    if (p < 1) el._raf = requestAnimationFrame(tick)
    else { el.textContent = final; el.classList.remove('is-glitching') }
  }
  el._raf = requestAnimationFrame(tick)
}

// One delegated listener: scrambles the matching title when the pointer enters its row/card/link.
export function initHoverScramble() {
  const find = (t) => {
    const card = t.closest('.card'); if (card) return [card, card.querySelector('h3')]
    const xp = t.closest('.xp li'); if (xp) return [xp, xp.querySelector('h3')]
    const a = t.closest('.nav__links a:not(.nav__status), .socials a'); return [a, a]
  }
  const handler = (e) => {
    const [root, target] = find(e.target)
    if (!root || !target || root.contains(e.relatedTarget)) return
    scramble(target, { duration: 0.5 })
  }
  document.addEventListener('mouseover', handler)
  document.addEventListener('focusin', handler)
  return () => { document.removeEventListener('mouseover', handler); document.removeEventListener('focusin', handler) }
}