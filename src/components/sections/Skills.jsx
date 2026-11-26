import { motion } from 'framer-motion'
import { Bot, Code2, Gauge, Workflow, Database, ClipboardCheck, Brain } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { skills } from '../../data/resumeData'

const categoryMeta = {
  'Automation Frameworks': { icon: Bot, span: 'lg:col-span-2' },
  'Languages': { icon: Code2 },
  'API & Performance Testing': { icon: Gauge },
  'CI/CD & DevOps': { icon: Workflow },
  'Databases': { icon: Database },
  'Testing Methodologies': { icon: ClipboardCheck, span: 'sm:col-span-2 lg:col-span-3' },
  'Core Competencies': { icon: Brain, span: 'sm:col-span-2 lg:col-span-3' },
}

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-surface-800/30">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-accent font-mono text-sm mb-2">02. skills</p>
          <h2 className="section-heading text-white">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => {
            const { icon: Icon = Bot, span = '' } = categoryMeta[group.category] || {}
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className={`glass-card-hover p-6 ${span}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon size={19} className="text-accent-light" />
                  </div>
                  <h3 className="text-white font-semibold text-base leading-snug">{group.category}</h3>
                  <span className="ml-auto text-xs font-mono text-slate-500">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <li key={item} className="skill-badge">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
