import { ArrowLeft, ArrowUpRight, Code2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { projects } from '../data/projects'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <NotFound />

  return (
    <>
      <Header />
      <main className="case-main">
        <div className="container">
          <Link className="back-link" to="/#projects"><ArrowLeft size={16} /> Back to projects</Link>
          <header className="case-hero">
            <div>
              <p className="eyebrow"><span /> Case study / {project.category}</p>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
              <div className="case-actions">
                {project.liveUrl && <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">View live demo <ArrowUpRight size={16} /></a>}
                {project.repository && <a className="button secondary" href={project.repository} target="_blank" rel="noreferrer"><Code2 size={16} /> Source repository</a>}
              </div>
            </div>
            <div className={`case-status ${project.accent}`}>
              <span>Status</span><b>{project.status}</b>
              <span>Year</span><b>{project.year}</b>
              <span>Primary category</span><b>{project.category}</b>
            </div>
          </header>

          <section className="case-section">
            <aside><span>01</span><h2>Overview</h2></aside>
            <div className="case-content">
              <h3>Problem definition</h3><p>{project.problem}</p>
              <h3>Engineering objective</h3><p>{project.solution}</p>
            </div>
          </section>

          <section className="case-section">
            <aside><span>02</span><h2>Architecture</h2></aside>
            <div className="case-content">
              <div className="architecture">
                {project.architecture.map((layer, index) => (
                  <div key={layer}><span>{String(index + 1).padStart(2, '0')}</span><b>{layer}</b>{index < project.architecture.length - 1 && <i>↓</i>}</div>
                ))}
              </div>
              <p className="architecture-note">A conceptual system view based on the repository and project description. It is not presented as a verified production deployment unless explicitly established.</p>
            </div>
          </section>

          <section className="case-section">
            <aside><span>03</span><h2>Implementation</h2></aside>
            <div className="case-content two-col">
              <div><h3>Technology selection</h3><div className="tag-row">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
              <div><h3>Major features</h3><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
            </div>
          </section>

          <section className="case-section">
            <aside><span>04</span><h2>Engineering decisions</h2></aside>
            <div className="case-content">
              <ul className="decision-list">{project.decisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
            </div>
          </section>

          <section className="case-section">
            <aside><span>05</span><h2>Challenges</h2></aside>
            <div className="case-content two-col">
              <ul>{project.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul>
              <div><h3>Testing and validation</h3><p>Validation is expected to cover core workflows, input states, failure handling, and mobile or browser layouts. Repository-specific test depth should be confirmed before describing measured outcomes.</p></div>
            </div>
          </section>

          <section className="case-section">
            <aside><span>06</span><h2>Limitations & next</h2></aside>
            <div className="case-content two-col">
              <div><h3>Current limitations</h3><ul>{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>Future roadmap</h3><ul>{project.roadmap.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

function NotFound() {
  return (
    <main className="not-found">
      <p>404 / Route unavailable</p>
      <h1>This path doesn’t exist.</h1>
      <Link className="button primary" to="/">Return home</Link>
    </main>
  )
}
