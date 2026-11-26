import { motion } from 'framer-motion'
import { Briefcase, MapPin, CalendarDays, ChevronRight } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { experience } from '../../data/resumeData'

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-accent font-mono text-sm mb-2">03. experience</p>
          <h2 className="section-heading text-white">Work Experience</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3" />
        </div>

        <div className="space-y-10">
          {experience.map((job, ji) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ji * 0.1, duration: 0.5 }}
              className="glass-card overflow-hidden"
            >
              {/* Company header */}
              <div className="p-5 sm:p-6 border-b border-white/5 flex flex-wrap items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                  <Briefcase size={22} className="text-accent-light" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">{job.company}</h3>
                  <div className="flex items-center gap-1.5 text-slate-400 text-sm mt-1">
                    <MapPin size={13} />
                    {job.location}
                  </div>
                </div>
              </div>

              {/* Roles */}
              <div className="p-5 sm:p-6 space-y-8">
                {job.roles.map((role, ri) => (
                  <div key={role.title} className="relative pl-5">
                    {/* Timeline accent */}
                    <div className="absolute left-0 top-1 bottom-0 w-px bg-gradient-to-b from-accent to-transparent" />
                    <div className="absolute left-[-3px] top-1 w-[7px] h-[7px] rounded-full bg-accent" />

                    {/* Role header */}
                    <div className="mb-4">
                      <h4 className="text-accent-light font-semibold text-base">{role.title}</h4>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                        <CalendarDays size={13} />
                        {role.period}
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-2.5">
                      {role.bullets.map((bullet, bi) => (
                        <motion.li
                          key={bi}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: bi * 0.06 }}
                          className="flex gap-2 text-slate-300 text-sm leading-relaxed"
                        >
                          <ChevronRight
                            size={15}
                            className="text-accent shrink-0 mt-0.5"
                          />
                          {bullet}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
