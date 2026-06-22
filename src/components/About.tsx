import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Database, Globe, Code } from 'lucide-react'

const highlights = [
  { icon: GraduationCap, label: 'BIM Student', desc: 'Pursuing Bachelor in Information Management' },
  { icon: Database, label: 'Database Engineer', desc: 'Designing & optimizing relational database systems' },
  { icon: Globe, label: 'Network Engineer', desc: 'Configuring & securing network infrastructure' },
  { icon: Code, label: 'Web Developer', desc: 'Building modern, performant web applications' },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <p className="section-label mb-3">About</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-text-heading)' }}>
            Who I Am
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            <p className="leading-relaxed mb-6" style={{ color: 'var(--color-text)' }}>
              I'm <strong style={{ color: 'var(--color-text-heading)' }}>Ram Yadav</strong>, a BIM Student, Database Engineer, 
              Network Engineer, and Web Developer based in Kathmandu, Nepal. I build digital solutions 
              that bridge the gap between data infrastructure and user experience.
            </p>
            <p className="leading-relaxed mb-6" style={{ color: 'var(--color-text)' }}>
              With expertise spanning database design, network configuration, and modern web development, 
              I approach every project with a holistic perspective — ensuring that systems are not only 
              functional but also scalable, secure, and performant.
            </p>
            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--color-text)' }}>
              <MapPin size={16} style={{ color: 'var(--color-accent)' }} />
              Kathmandu, Nepal
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
            className="grid gap-3"
          >
            {highlights.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-4 rounded-xl card-hover"
                  style={{
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    transitionDelay: `${i * 50}ms`,
                  }}
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8b5cf6]/20 to-[#6366f1]/20 flex items-center justify-center shrink-0">
                    <Icon size={18} style={{ color: 'var(--color-accent-light)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-0.5" style={{ color: 'var(--color-text-heading)' }}>{item.label}</p>
                    <p className="text-xs" style={{ color: 'var(--color-text)' }}>{item.desc}</p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
