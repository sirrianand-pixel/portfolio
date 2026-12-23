import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Contact', 'contact'],
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const location = useLocation()

  useEffect(() => {
    if (location.pathname !== '/') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])

  const navigate = (id: string) => {
    setOpen(false)
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="wordmark" to="/" aria-label="Anandh home">
          <span>AN</span><b>AN</b><i>.</i>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, id]) => (
            <button className={active === id ? 'active' : ''} key={id} onClick={() => navigate(id)}>
              {label}
            </button>
          ))}
        </nav>
        <a className="nav-resume" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
          <Download size={15} /> Resume
        </a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([label, id]) => (
            <button key={id} onClick={() => navigate(id)}>{label}</button>
          ))}
          <a href="/resume.pdf" download><Download size={16} /> Download Resume</a>
        </nav>
      )}
    </header>
  )
}
