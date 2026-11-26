import { motion } from 'framer-motion'
import { Download, FolderGit2, Github, Mail, ArrowDown } from 'lucide-react'
import { personal } from '../../data/resumeData'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient blob */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="section-container relative z-10 text-center px-4">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Status badge */}
          <motion.div variants={item} className="inline-flex items-center gap-2 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-sm text-slate-400 font-medium">Open to opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-4 tracking-tight"
          >
            <span className="text-white">{personal.name.split(' ')[0]} </span>
            <span className="gradient-text">{personal.name.split(' ')[1]}</span>
          </motion.h1>

          {/* Title */}
          <motion.div variants={item} className="mb-6">
            <span className="font-mono text-accent text-lg sm:text-xl">
              {'<'} SDET{' '}
              <span className="text-slate-400">/</span>{' '}
              QA Automation Engineer {'>'}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed mb-10"
          >
            Building robust test automation frameworks that catch bugs before users do.
            Playwright · Cypress · API Testing · CI/CD · Kubernetes Debugging — quality engineered end-to-end.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={`${import.meta.env.BASE_URL}Bhuvanyu_Guru_Resume.pdf`}
              download="Bhuvanyu_Guru_Resume.pdf"
              className="btn-primary"
            >
              <Download size={16} />
              Download Resume
            </a>
            <button
              onClick={() => handleScroll('#projects')}
              className="btn-outline"
            >
              <FolderGit2 size={16} />
              View Projects
            </button>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <Github size={16} />
              GitHub
            </a>
            <button
              onClick={() => handleScroll('#contact')}
              className="btn-outline"
            >
              <Mail size={16} />
              Contact Me
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => handleScroll('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
