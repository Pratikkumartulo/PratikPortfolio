import { Link } from 'react-router-dom'
import { useMagnetic } from '../hooks/useMagnetic'

export default function Button({ to, href, variant = 'primary', children, ...rest }) {
  const ref = useMagnetic()
  const cls = `btn btn--${variant}`
  if (to) return <Link ref={ref} to={to} className={cls} {...rest}>{children}</Link>
  return (
    <a ref={ref} href={href} className={cls}
      {...(href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}