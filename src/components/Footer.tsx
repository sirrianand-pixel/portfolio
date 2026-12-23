import { ArrowUp, Code2 } from 'lucide-react'
import { profile } from '../data/profile'

const currentYear = 2026

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {currentYear} Anandh. Built with care and intent.</p>
        <div className="footer-actions">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Code2 size={18} /></a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
