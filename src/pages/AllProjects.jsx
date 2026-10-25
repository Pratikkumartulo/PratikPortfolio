import { sortedProjects } from '../data/projects'
import { useGsap } from '../hooks/useGsap'
import { useMeta } from '../hooks/useMeta'
import { revealOnScroll } from '../utils/animations'
import ProjectGrid from '../components/ProjectGrid'
import SectionHeading from '../components/SectionHeading'

export default function AllProjects() {
  useMeta('Work', 'All projects by Pratik Tulo.')
  const ref = useGsap((el, { reduced }) => { if (!reduced) revealOnScroll(el) })
  return (
    <div ref={ref} className="section page-top">
      <SectionHeading id="all-h" title="All projects" note={`${sortedProjects.length} projects`} />
      <ProjectGrid projects={sortedProjects} />
    </div>
  )
}
