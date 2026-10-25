import { Link } from 'react-router-dom'
import { useMeta } from '../hooks/useMeta'

export default function NotFound() {
  useMeta('Not found', 'This page does not exist.')
  return (
    <section className="section page-top notfound">
      <p className="muted">Error 404</p>
      <h1>That page does not exist.</h1>
      <p className="lead">The link may be wrong, or the project may have been renamed.</p>
      <Link className="btn btn--primary" to="/work">Back to projects</Link>
    </section>
  )
}
