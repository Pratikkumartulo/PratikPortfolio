import { Link } from 'react-router-dom'
import ProjectArt from './ProjectArt'

export default function ProjectCard({ project, index, className = '' }) {
  const n = String(project.displayOrder ?? index + 1).padStart(2, '0')
  return (
    <article className={`card ${className}`} data-reveal>
      <Link to={`/work/${project.slug}`} className="card__link" aria-label={`${project.title}, view project`}>
        <div className="card__media">
          {project.coverImage
            ? <img src={project.coverImage} alt={`${project.title} preview`} loading="lazy" />
            : <ProjectArt variant={project.art} title={project.title} />}
        </div>
        <div className="card__meta"><span>{n}</span><span>{project.category}</span></div>
        <div className="card__head"><h3>{project.title}</h3><span className="card__arrow" aria-hidden="true">↗</span></div>
        <p className="muted">{project.shortDescription}</p>
        <ul className="tags">{project.technologies.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
      </Link>
    </article>
  )
}
