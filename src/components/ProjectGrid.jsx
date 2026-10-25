import ProjectCard from './ProjectCard'

// Asymmetric rhythm: spans cycle so the grid never repeats one layout.
const spans = ['span-7', 'span-5 offset', 'span-5', 'span-7 offset', 'span-6']

export default function ProjectGrid({ projects }) {
  return (
    <div className="grid">
      {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} className={spans[i % spans.length]} />)}
    </div>
  )
}
