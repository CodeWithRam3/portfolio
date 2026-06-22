import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, GithubIcon } from './Icons'
import Lightbox from './Lightbox'
import { useAudio } from '../hooks/useAudio'

const projects = [
  {
    title: 'Inventory Management System',
    desc: 'Full-stack inventory management system with real-time stock tracking, supplier management, and reporting dashboards.',
    longDesc: 'Built a comprehensive inventory management solution featuring real-time stock level monitoring, automated reorder alerts, supplier management portal, and interactive reporting dashboards with export capabilities. The system handles thousands of SKUs with sub-second query times.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    gradient: 'from-[#8b5cf6] to-[#6366f1]',
    githubUrl: 'https://github.com/CodeWithRam3',
    liveUrl: '#',
    images: [
      { src: '/project-imgs/ims-1.jpg', alt: 'Inventory Dashboard' },
      { src: '/project-imgs/ims-2.jpg', alt: 'Stock Management' },
    ],
  },
  {
    title: 'Network Monitoring Dashboard',
    desc: 'Real-time network monitoring tool with live bandwidth graphs, device discovery, and automated alerting system.',
    longDesc: 'Developed a network monitoring dashboard that provides real-time visibility into network infrastructure. Features include automatic device discovery via SNMP, live bandwidth utilization graphs, latency monitoring, and configurable alert thresholds with email notifications.',
    tags: ['React', 'Python', 'SNMP', 'WebSocket'],
    gradient: 'from-[#06b6d4] to-[#3b82f6]',
    githubUrl: 'https://github.com/CodeWithRam3',
    liveUrl: '#',
    images: [],
  },
  {
    title: 'E-Commerce Platform',
    desc: 'Modern e-commerce platform with cart management, payment integration, and admin analytics panel.',
    longDesc: 'Designed and built a full-featured e-commerce platform with product catalog management, shopping cart with persistent state, Stripe payment integration, order tracking, and an admin dashboard with sales analytics, inventory management, and customer insights.',
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Stripe'],
    gradient: 'from-[#f59e0b] to-[#ef4444]',
    githubUrl: 'https://github.com/CodeWithRam3',
    liveUrl: '#',
    images: [],
  },
  {
    title: 'Database Migration Tool',
    desc: 'CLI tool for automated database schema migrations with rollback support, written in Node.js.',
    longDesc: 'Created a command-line database migration tool that supports MySQL and PostgreSQL. Features include version-controlled schema migrations, automatic rollback on failure, seed data management, migration status tracking, and a dry-run mode for safe previewing of changes.',
    tags: ['Node.js', 'MySQL', 'PostgreSQL', 'CLI'],
    gradient: 'from-[#10b981] to-[#059669]',
    githubUrl: 'https://github.com/CodeWithRam3',
    liveUrl: '#',
    images: [],
  },
]

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [glow, setGlow] = useState({ x: 50, y: 50 })

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const rotX = (y - 50) / 10
    const rotY = (x - 50) / -10
    ref.current.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
    setGlow({ x, y })
  }

  const onLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
    setGlow({ x: 50, y: 50 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-card relative rounded-xl overflow-hidden ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(139, 92, 246, 0.1), transparent 60%)`,
        }}
      />
      {children}
    </div>
  )
}

function ProjectModal({ project, onClose }: { project: typeof projects[number]; onClose: () => void }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl rounded-2xl overflow-hidden glass"
        >
          <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text-heading)' }}>
                {project.title}
              </h3>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ color: 'var(--color-text)' }}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {project.images.length > 0 && (
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {project.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightboxIndex(i)}
                    className="shrink-0 w-20 h-14 rounded-lg overflow-hidden opacity-80 hover:opacity-100 transition-opacity border"
                    style={{ borderColor: 'var(--color-border)' }}
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-text)' }}>
              {project.longDesc}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 text-xs font-medium rounded-md glass">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-all glass glow-border ripple"
                style={{ color: 'var(--color-text)' }}
              >
                <GithubIcon size={14} />
                View Code
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg text-white transition-all neon-glow ripple"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #6366f1)' }}
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {lightboxIndex !== null && (
        <Lightbox
          images={project.images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[number] | null>(null)
  const play = useAudio()

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <p className="section-label mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: 'var(--color-text-heading)' }}>
            Featured Work
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1 }}
            >
              <TiltCard>
                <div
                  className="group relative rounded-xl p-6 card-hover overflow-hidden cursor-pointer glass glow-border"
                  onClick={() => setSelectedProject(project)}
                  style={{ transformStyle: 'preserve-3d' }}
                  onMouseEnter={() => play('hover')}
                >
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />

                  <div className="relative z-10" style={{ transform: 'translateZ(30px)' }}>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white text-lg font-bold opacity-80`}>
                        {project.title.charAt(0)}
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg transition-colors" style={{ color: 'var(--color-text-muted)' }} onClick={(e) => e.stopPropagation()}>
                          <GithubIcon size={16} />
                        </a>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg transition-colors" style={{ color: 'var(--color-text-muted)' }} onClick={(e) => e.stopPropagation()}>
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                    <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--color-text-heading)' }}>
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text)' }}>
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 text-[10px] font-medium rounded-md glass">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
