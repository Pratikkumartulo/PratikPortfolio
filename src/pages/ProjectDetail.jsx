import { Link, useParams } from 'react-router-dom'
import { getProject, sortedProjects } from '../data/projects'
import { useGsap } from '../hooks/useGsap'
import { useMeta } from '../hooks/useMeta'
import { gsap, revealOnScroll } from '../utils/animations'
import ProjectArt from '../components/ProjectArt'
import Button from '../components/Button'
import NotFound from './NotFound'

const List = ({ title, items }) => items?.length ? (
  <section className="pd__block" data-reveal><h2>{title}</h2><ul className="pd__list">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>
) : null
const Text = ({ title, text }) => text ? (
  <section className="pd__block" data-reveal><h2>{title}</h2><p className="lead">{text}</p></section>
) : null

export default function ProjectDetail() {
  const { slug } = useParams()
  const p = getProject(slug)
  useMeta(p?.title, p?.shortDescription)
  const ref = useGsap((el, { reduced }) => {
    if (reduced || !p) return
    gsap.from('.pd__title', { yPercent: 40, opacity: 0, duration: 0.9, ease: 'power4.out' })
    gsap.from('.pd__hero', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power3.inOut' })
    revealOnScroll(el)
  }, [slug])
  if (!p) return <NotFound />

  const i = sortedProjects.findIndex((x) => x.slug === slug)
  const prev = sortedProjects[(i - 1 + sortedProjects.length) % sortedProjects.length]
  const next = sortedProjects[(i + 1) % sortedProjects.length]
  const facts = [['Category', p.category], ['Role', p.role], ['Year', p.year]].filter(([, v]) => v)

  return (
    <article ref={ref} className="pd page-top">
      <Link to="/work" className="pd__back">← All projects</Link>
      <h1 className="pd__title">{p.title}</h1>
      <p className="lead pd__overview">{p.overview}</p>
      <div className="pd__hero">
        {p.coverImage ? <img src={p.coverImage} alt={`${p.title} cover`} /> : <ProjectArt variant={p.art} title={p.title} />}
      </div>
      <div className="pd__cols">
        <aside className="pd__side">
          <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            <div><dt>Stack</dt><dd><ul className="tags">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
          </dl>
          {(p.githubUrl || p.liveUrl) && (
            <div className="pd__links">
              {p.githubUrl && <Button href={p.githubUrl} variant="ghost">GitHub repository</Button>}
              {p.liveUrl && <Button href={p.liveUrl}>Live demo</Button>}
            </div>
          )}
        </aside>
        <div className="pd__main">
          <Text title="The problem" text={p.problem} />
          <Text title="The approach" text={p.solution} />
          <List title="Goals" items={p.goals} />
          <List title="Main features" items={p.features} />
          <List title="My contributions" items={p.contributions} />
          <Text title="Architecture" text={p.architecture} />
          {p.challenges?.length > 0 && (
            <section className="pd__block" data-reveal><h2>Challenges and solutions</h2>
              {p.challenges.map((c) => <p key={c.challenge}><strong>{c.challenge}</strong><br />{c.solution}</p>)}
            </section>
          )}
        </div>
      </div>
      {p.gallery?.length > 0 && (
        <div className="pd__gallery">{p.gallery.map((g, k) => <img key={g} src={g} alt={`${p.title} screenshot ${k + 1}`} loading="lazy" data-reveal />)}</div>
      )}
      <nav className="pd__pn" aria-label="Project navigation">
        <Link to={`/work/${prev.slug}`}><span className="muted">Previous</span>{prev.title}</Link>
        <Link to={`/work/${next.slug}`}><span className="muted">Next</span>{next.title}</Link>
      </nav>
    </article>
  )
}
