export function scrollToHash(hash, smooth = true) {
  const el = document.getElementById(hash.replace('#', ''))
  if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
  return !!el
}
