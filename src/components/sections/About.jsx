import { motion } from 'framer-motion'
import { MapPin, Mail, Github, Linkedin, Briefcase, CalendarDays } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { personal, summary, impactStats, experience } from '../../data/resumeData'

const initials = personal.name.split(' ').map(part => part[0]).join('')

const details = [
  { icon: Briefcase, text: experience[0].company },
  { icon: MapPin, text: personal.location },
  { icon: CalendarDays, text: 'In QA since 2023' },
]

const socials = [
  { icon: Mail, label: 'Email', href: `mailto:${personal.email}` },
  { icon: Github, label: 'GitHub', href: personal.github },
  { icon: Linkedin, label: 'LinkedIn', href: personal.linkedin },
]

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-accent font-mono text-sm mb-2">01. about</p>
          <h2 className="section-heading text-white">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Profile card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 glass-card p-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-accent bg-gradient-to-br from-accent to-purple-600 text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-accent/25 shrink-0">
                {initials}
              </div>
              <div>
                <h3 className="text-white font-bold text-lg leading-tight">{personal.name}</h3>
                <p className="text-accent-light font-mono text-xs mt-1">{personal.title}</p>
              </div>
            </div>

            <ul className="mt-6 pt-5 border-t border-white/10 space-y-3">
              {details.map(d => (
                <li key={d.text} className="flex items-center gap-3 text-slate-300 text-sm">
                  <d.icon size={15} className="text-accent-light shrink-0" />
                  {d.text}
                </li>
              ))}
              <li className="flex items-center gap-3 text-sm">
                <Mail size={15} className="text-accent-light shrink-0" />
                <a
                  href={`mailto:${personal.email}`}
                  className="text-slate-300 hover:text-accent-light transition-colors break-all"
                >
                  {personal.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:border-accent/40 hover:text-accent-light transition-all text-xs font-medium"
                >
                  <s.icon size={14} />
                  {s.label}
                </a>
              ))}
            </div>
          </motion.aside>

          {/* Story + impact */}
          <div className="lg:col-span-8">
            <p className="text-white text-lg sm:text-xl font-medium leading-relaxed">{summary[0]}</p>
            <p className="text-slate-400 text-base leading-relaxed mt-5">{summary[1]}</p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {impactStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="glass-card-hover p-4"
                >
                  <p className="gradient-text text-3xl font-extrabold tracking-tight">{stat.value}</p>
                  <p className="text-slate-400 text-xs font-medium leading-snug mt-1.5">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
