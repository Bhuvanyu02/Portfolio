import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { achievements } from '../../data/resumeData'

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-surface-800/30">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-12">
          <p className="text-accent font-mono text-sm mb-2">06. achievements</p>
          <h2 className="section-heading text-white">Achievements</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass-card-hover p-5 flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
                <Trophy size={18} className="text-amber-400" />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{ach}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
