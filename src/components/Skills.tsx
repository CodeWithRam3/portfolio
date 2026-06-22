import { motion } from 'framer-motion'
import { Database, Globe, Code, Server } from 'lucide-react'

const skillCategories = [
  {
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 90 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 70 },
      { name: 'SQLite', level: 85 },
      { name: 'Database Design', level: 88 },
      { name: 'Query Optimization', level: 82 },
    ],
    gradient: 'from-[#10b981] to-[#059669]',
  },
  {
    title: 'Networking',
    icon: Globe,
    skills: [
      { name: 'Cisco IOS', level: 85 },
      { name: 'VLAN', level: 80 },
      { name: 'Routing & Switching', level: 82 },
      { name: 'Network Security', level: 75 },
      { name: 'Wireshark', level: 78 },
      { name: 'TCP/IP', level: 90 },
    ],
    gradient: 'from-[#06b6d4] to-[#3b82f6]',
  },
  {
    title: 'Frontend',
    icon: Code,
    skills: [
      { name: 'React', level: 88 },
      { name: 'TypeScript', level: 82 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Next.js', level: 75 },
      { name: 'HTML/CSS', level: 92 },
      { name: 'JavaScript', level: 88 },
    ],
    gradient: 'from-[#8b5cf6] to-[#6366f1]',
  },
  {
    title: 'Backend & Tools',
    icon: Server,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 82 },
      { name: 'REST APIs', level: 88 },
      { name: 'Git', level: 80 },
      { name: 'Linux', level: 78 },
      { name: 'Docker', level: 70 },
    ],
    gradient: 'from-[#f59e0b] to-[#ef4444]',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <p className="section-label mb-3">Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-text-heading)' }}>
            Technical Expertise
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const CatIcon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-xl p-6 card-hover glass glow-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                    <CatIcon size={16} className="text-white" />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                    {category.title}
                  </h3>
                </div>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex flex-col gap-3"
                >
                  {category.skills.map((skill) => (
                    <motion.div key={skill.name} variants={itemVariants} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium" style={{ color: 'var(--color-text)' }}>
                          {skill.name}
                        </span>
                        <motion.span
                          className="text-[10px] font-medium"
                          style={{ color: 'var(--color-text-muted)' }}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-border)' }}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
