import { ArrowUpRight, Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-visual ${project.accent}`}>
        <div className="visual-top"><span /><span /><span /></div>
        <div className="visual-code">
          <p><b>project</b> / {project.slug}</p>
          <code><span>01</span> const status = "{project.status}"</code>
          <code><span>02</span> const stack = [{project.technologies.length}]</code>
          <code><span>03</span> // engineering in public</code>
        </div>
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span className={`status ${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-row">
          {project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          <Link to={`/projects/${project.slug}`}>View case study <ArrowUpRight size={16} /></Link>
          {project.repository && (
            <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source`}>
              <Code2 size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
