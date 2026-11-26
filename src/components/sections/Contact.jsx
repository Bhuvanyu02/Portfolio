import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, Phone, Send } from 'lucide-react'
import SectionWrapper from '../ui/SectionWrapper'
import { personal } from '../../data/resumeData'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    description: 'Best way to reach me',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: `github.com/${personal.github.split('/').pop()}`,
    href: personal.github,
    description: 'Check out my projects',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/bhuvanyu02',
    href: personal.linkedin,
    description: 'Connect professionally',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personal.location,
    href: null,
    description: 'Currently based here',
  },
]

export default function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="text-accent font-mono text-sm mb-2">07. contact</p>
          <h2 className="section-heading text-white">Get In Touch</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-3 mx-auto" />
          <p className="text-slate-400 mt-5 max-w-xl mx-auto text-sm leading-relaxed">
            I'm open to new opportunities, collaborations, or just a conversation about
            QA automation and software quality. Drop me a message!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {contactLinks.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="glass-card-hover p-4 flex gap-3 items-start block"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon size={16} className="text-accent-light" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">{item.description}</p>
                      <p className="text-white text-sm font-medium mt-0.5 break-all">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="glass-card p-4 flex gap-3 items-start">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon size={16} className="text-accent-light" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">{item.description}</p>
                      <p className="text-white text-sm font-medium mt-0.5">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Email CTA — no fake form; direct email link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 sm:p-8 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Send size={24} className="text-accent-light" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Send Me an Email</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed max-w-sm mx-auto">
              Click the button below to open your email client with my address pre-filled.
              I typically respond within 24 hours.
            </p>
            <a
              href={`mailto:${personal.email}?subject=Opportunity%20for%20Bhuvanyu%20Guru&body=Hi%20Bhuvanyu%2C%0A%0A`}
              className="btn-primary"
            >
              <Mail size={16} />
              Email {personal.email}
            </a>
            <p className="text-xs text-slate-600 mt-4">
              * This opens your default email client. No backend required.
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
