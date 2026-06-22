import { motion } from 'framer-motion'
import { GraduationCap, Briefcase } from './Icons'

const timeline = [
  {
    type: 'education',
    title: 'BIM (Bachelor in Information Management)',
    institution: 'Orchid International College',
    period: '2022 - Present',
    desc: 'Pursuing a comprehensive degree in Information Management with coursework in database systems, networking, web technologies, and business informatics.',
  },
  {
    type: 'work',
    title: 'Freelance Web Developer',
    institution: 'Self-Employed',
    period: '2023 - Present',
    desc: 'Building custom web applications and database solutions for clients, ranging from inventory management systems to e-commerce platforms.',
  },
  {
    type: 'education',
    title: 'Higher Secondary Education',
    institution: 'Janjyoti Secondary Boarding School Bardiya',
    period: '2020 - 2022',
    desc: 'Completed higher secondary education with a focus on Management and Computer Science fundamentals.',
  },
]

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 md:py-32" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <p className="section-label mb-3">Timeline</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-text-heading)' }}>
            Education & Work
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full" />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[19px] top-2 bottom-2 w-[2px]" style={{ background: 'linear-gradient(180deg, var(--color-accent), var(--color-accent-dark), transparent)' }} />

          {timeline.map((item, idx) => {
            const Icon = item.type === 'education' ? GraduationCap : Briefcase
            return (
              <motion.div
                key={`${item.title}-${idx}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="relative flex gap-6 pb-10 last:pb-0"
              >
                <div className="relative z-10">
                  <motion.div
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    style={{
                      boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)',
                    }}
                  >
                    <Icon size={16} className="text-white" />
                  </motion.div>
                  <div
                    className="absolute -inset-1 rounded-xl opacity-30 blur-sm"
                    style={{
                      background: 'linear-gradient(135deg, var(--color-accent), var(--color-accent-dark))',
                    }}
                  />
                </div>
                <div className="flex-1 pt-1">
                  <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                    {item.type === 'education' ? 'Education' : 'Work'}
                  </span>
                  <h3 className="text-sm font-semibold mt-1" style={{ color: 'var(--color-text-heading)' }}>
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                    {item.institution} · {item.period}
                  </p>
                  <p className="text-xs leading-relaxed mt-2" style={{ color: 'var(--color-text)' }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
