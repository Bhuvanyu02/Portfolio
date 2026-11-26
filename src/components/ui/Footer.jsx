import { Github, Linkedin, Mail, ArrowUp, Terminal } from 'lucide-react'
import { personal } from '../../data/resumeData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-surface-800/50 py-10">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-accent rounded-lg flex items-center justify-center">
              <Terminal size={14} className="text-white" />
            </div>
            <span className="font-mono text-sm text-slate-400">
              {personal.name} <span className="text-accent">·</span> {year}
            </span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <Github size={17} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <Mail size={17} />
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-medium"
          >
            Back to top
            <span className="w-6 h-6 rounded-lg border border-white/10 flex items-center justify-center hover:border-accent/40 transition-colors">
              <ArrowUp size={12} />
            </span>
          </button>
        </div>

        {/* Attribution */}
        <div className="text-center mt-6 pt-6 border-t border-white/5">
          <p className="text-xs text-slate-600">
            Built with React, Vite, Tailwind CSS & Framer Motion · Deployed on GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  )
}
