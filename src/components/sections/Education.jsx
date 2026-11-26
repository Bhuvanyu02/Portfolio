import { motion } from 'framer-motion'
import { GraduationCap, Award, ExternalLink, CalendarDays, MapPin } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { education, certifications } from '../../data/resumeData'

export default function Education() {
  return (
    <SectionWrapper id="education">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-accent font-mono text-sm mb-2">05. education</p>
          <h2 className="section-heading text-white">Education & Certifications</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Education cards */}
          <div>
            <h3 className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-4">
              Academic Background
            </h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-5 hover:border-accent/30 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center shrink-0">
                      <GraduationCap size={18} className="text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm leading-snug mb-1">
                        {edu.degree}
                      </h4>
                      <p className="text-accent-light font-medium text-sm">{edu.institution}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <CalendarDays size={11} />
                          {edu.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={11} />
                          {edu.location}
                        </span>
                      </div>
                      {edu.grade && (
                        <span className="inline-block mt-2 px-2.5 py-0.5 rounded-md bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-4">
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                  className="glass-card p-5 hover:border-accent/30 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
                      <Award size={18} className="text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-sm leading-snug mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-slate-400 text-sm">{cert.issuer}</p>
                      {cert.link && (
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-3 text-xs text-accent-light hover:text-accent font-medium transition-colors"
                        >
                          <ExternalLink size={12} />
                          View Certificate
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
