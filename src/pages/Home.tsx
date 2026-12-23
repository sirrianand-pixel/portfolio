import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Code2, MapPin, Mail, Copy, Check, Link, BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import { profile, skillGroups } from '../data/profile'
import { projects } from '../data/projects'

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
}

export function Home() {
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  const copyEmail = async () => {
    if (!profile.email) return
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid container">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <div className="availability"><span /> {profile.availability}</div>
              <p className="hero-kicker">SOFTWARE DEVELOPER / AI ENGINEERING</p>
              <h1>Building intelligent software.<br /><em>Exploring what's possible.</em></h1>
              <p className="hero-text">I'm Anandh, a software developer interested in AI engineering, application development and privacy-conscious systems. I enjoy understanding technology from the fundamentals and turning ideas into practical software.</p>
              <div className="hero-location"><MapPin size={16} /> {profile.location}</div>
              <div className="hero-actions">
                <button type="button" className="button primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                  Explore projects <ArrowRight size={17} />
                </button>
                <a className="button secondary" href={`${import.meta.env.BASE_URL}resume.pdf`} download><Download size={16} /> Download resume</a>
              </div>
              <div className="hero-links">
                <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub</a>
                {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer"><Link size={17} /> LinkedIn</a> : <span className="unavailable"><Link size={17} /> LinkedIn · add profile</span>}
              </div>
            </motion.div>

            <motion.div className="terminal-wrap" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.12 }}>
              <div className="terminal">
                <div className="terminal-bar">
                  <div><span /><span /><span /></div>
                  <p>anandh@portfolio <b>~/profile</b></p>
                  <span>zsh</span>
                </div>
                <div className="terminal-body">
                  <div><span className="prompt">$</span> whoami</div>
                  <p>Anandh</p>
                  <div><span className="prompt">$</span> focus --areas</div>
                  <ul><li>AI Engineering</li><li>Software Development</li><li>Cybersecurity</li></ul>
                  <div><span className="prompt">$</span> philosophy</div>
                  <p className="philosophy">Understand <b>→</b> Build <b>→</b> Test <b>→</b> Improve</p>
                  <div className="terminal-last"><span className="prompt">$</span> <i /></div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section id="about" className="section" {...reveal}>
          <div className="container">
            <SectionHeading eyebrow="01 / About" title="Engineer by curiosity. Builder by practice." />
            <div className="about-grid">
              <div className="about-main">
                <p className="lead">I’m developing a foundation across software engineering, intelligent applications, mobile systems, and cybersecurity—through practical projects and first-principles learning.</p>
                <p>My education is in computing, and I’m especially interested in how AI agents, application architecture, operating systems, and privacy constraints shape software in the real world. I value clear reasoning, maintainable implementation, and measured claims over polished presentation without substance.</p>
                <p>My current direction is to deepen my ability to design and build usable systems, understand model and system behavior, and improve through testing and iteration.</p>
              </div>
              <aside className="about-sidebar">
                <div><GraduationCap /><p><span>Education</span>{profile.education.course}</p></div>
                <div><BriefcaseBusiness /><p><span>Career objective</span>Software development internship or entry-level engineering role</p></div>
                <div><MapPin /><p><span>Based in</span>{profile.location}</p></div>
              </aside>
            </div>
          </div>
        </motion.section>

        <motion.section id="skills" className="section section-alt" {...reveal}>
          <div className="container">
            <SectionHeading eyebrow="02 / Technical skills" title="Tools organized by where they fit." intro="This is a working map of technologies I use and learn—not a ranking or a percentage-based claim." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-index">{String(index + 1).padStart(2, '0')}</div>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                  <div className="tag-row">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="projects" className="section" {...reveal}>
          <div className="container">
            <SectionHeading eyebrow="03 / Selected work" title="Projects with documented decisions." intro="Each project distinguishes implemented work, learning scope, limitations, and next steps." />
            <div className="project-filter" aria-label="Filter projects">
              {categories.map((category) => (
                <button type="button" className={filter === category ? 'active' : ''} key={category} onClick={() => setFilter(category)}>{category}</button>
              ))}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
          </div>
        </motion.section>

        <motion.section id="experience" className="section section-alt" {...reveal}>
          <div className="container">
            <SectionHeading eyebrow="04 / Experience" title="Learning through implementation." />
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-marker"><span /></div>
                <div className="timeline-date">Current</div>
                <div className="timeline-content">
                  <p className="timeline-type">Independent engineering work</p>
                  <h3>Applied Software and AI Projects</h3>
                  <p>Building full-stack, mobile, computer-vision, and networking projects while learning secure architecture and software fundamentals.</p>
                  <div className="tag-row"><span>React</span><span>Flutter</span><span>Python</span><span>MySQL</span><span>Linux</span></div>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-marker"><span /></div>
                <div className="timeline-date">Not yet published</div>
                <div className="timeline-content">
                  <p className="timeline-type">Internship experience</p>
                  <h3>Available for the right opportunity</h3>
                  <p>This section is intentionally reserved rather than filled with unverified experience. Internship and professional roles can be added here as they are completed.</p>
                </div>
              </article>
            </div>
          </div>
        </motion.section>

        <motion.section id="education" className="section" {...reveal}>
          <div className="container">
            <SectionHeading eyebrow="05 / Education" title="A computing foundation in progress." />
            <div className="education-grid">
              <article className="education-card">
                <p className="education-date">Dates / graduation year: to be configured</p>
                <h3>{profile.education.institution}</h3>
                <p>{profile.education.course}</p>
                <div><span>Location</span><b>{profile.education.location}</b></div>
                <div><span>Academic performance</span><b>Not publicly listed</b></div>
              </article>
              <article className="education-card muted-card">
                <p className="education-date">Earlier education</p>
                <h3>{profile.school}</h3>
                <p>Secondary / residential school education</p>
                <div><span>Location</span><b>Pattikonda, Andhra Pradesh</b></div>
              </article>
            </div>
          </div>
        </motion.section>

        <motion.section id="contact" className="section contact-section" {...reveal}>
          <div className="container contact-grid">
            <div>
              <p className="eyebrow"><span /> 06 / Contact</p>
              <h2>Interested in building something meaningful?</h2>
              <p>I’m open to internships and entry-level software engineering opportunities, particularly where curiosity, learning, and practical implementation matter.</p>
            </div>
            <div className="contact-panel">
              <div className="contact-row"><Mail /><div><span>Email</span>{profile.email ? <b>{profile.email}</b> : <b>Email address not yet published</b>}</div></div>
              <div className="contact-row"><Code2 /><div><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a></div></div>
              <div className="contact-row"><MapPin /><div><span>Location</span><b>{profile.location}</b></div></div>
              <button className="copy-button" type="button" onClick={copyEmail} disabled={!profile.email}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : profile.email ? 'Copy email' : 'Email unavailable'}
              </button>
            </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  )
}
