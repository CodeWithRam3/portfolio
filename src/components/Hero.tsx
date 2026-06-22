import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Mail, FileText, GithubIcon, LinkedinIcon, PythonIcon, JavaIcon, LinuxIcon, HTML5Icon, CSS3Icon, JavaScriptIcon, NodeJSIcon, MySQLIcon, DockerIcon, ShieldIcon } from './Icons'
import CVModal from './CVModal'
import { useAudio } from '../hooks/useAudio'

const roles = [
  'Web Developer',
  'BIM Student',
  'Networking Enthusiast',
  'Cyber Security Learner',
]

function TypewriterText() {
  const [text, setText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let delay = isDeleting ? 20 : 50
    if (!isDeleting && charIndex === current.length) delay = 2000
    if (isDeleting && charIndex === 0) delay = 500

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setText(current.slice(0, charIndex + 1))
        setCharIndex(p => p + 1)
      } else if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true)
      } else if (isDeleting && charIndex > 0) {
        setText(current.slice(0, charIndex - 1))
        setCharIndex(p => p - 1)
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false)
        setRoleIndex(p => (p + 1) % roles.length)
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <span>
      {text}
      <span className="inline-block w-[2px] h-[1em] ml-0.5 bg-[var(--color-accent)] animate-cursor align-middle" />
    </span>
  )
}

const techStack = [
  { Icon: PythonIcon, label: 'Python' },
  { Icon: JavaIcon, label: 'Java' },
  { Icon: LinuxIcon, label: 'Linux' },
  { Icon: HTML5Icon, label: 'HTML5' },
  { Icon: CSS3Icon, label: 'CSS3' },
  { Icon: JavaScriptIcon, label: 'JavaScript' },
  { Icon: NodeJSIcon, label: 'Node.js' },
  { Icon: MySQLIcon, label: 'MySQL' },
  { Icon: DockerIcon, label: 'Docker' },
  { Icon: ShieldIcon, label: 'Security' },
]

function TechRing() {
  return (
    <div className="hidden lg:block absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64">
      <div className="relative w-full h-full animate-spin-slower">
        {techStack.map(({ Icon, label }, i) => {
          const angle = (i / techStack.length) * Math.PI * 2
          const radius = 100
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          return (
            <div
              key={label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-125"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-accent-light)',
                }}
                title={label}
              >
                <Icon size={16} />
              </div>
            </div>
          )
        })}
      </div>
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: '1px dashed var(--color-border)',
          opacity: 0.3,
        }}
      />
    </div>
  )
}

function MagneticButton({ children, className = '', ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  const ref = useRef<HTMLDivElement>(null)

  const onMouse = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`
  }

  const onLeave = () => {
    if (!ref.current) return
    ref.current.style.transform = 'translate(0, 0)'
  }

  return (
    <div ref={ref} onMouseMove={onMouse} onMouseLeave={onLeave} className="magnetic-btn inline-block" {...props}>
      {children}
    </div>
  )
}

export default function Hero() {
  const [cvOpen, setCvOpen] = useState(false)
  const play = useAudio()

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px] animate-pulse-glow" style={{ backgroundColor: 'var(--color-accent)' }} />
        <div className="absolute top-1/3 right-1/3 w-80 h-80 rounded-full blur-[80px] animate-pulse-glow" style={{ backgroundColor: 'var(--color-accent-dark)', opacity: 0.3, animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-[80px] animate-pulse-glow" style={{ backgroundColor: 'var(--color-accent-light)', opacity: 0.2, animationDelay: '2s' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--color-accent)' }}>
            Portfolio
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
          style={{ color: 'var(--color-text-heading)' }}
        >
          Hi, I'm{' '}
          <span className="gradient-text text-neon">Ram Yadav</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8 h-8"
          style={{ color: 'var(--color-text)' }}
        >
          <TypewriterText />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {['BIM Student', 'Database Engineer', 'Network Engineer', 'Web Developer', 'IT Enthusiast'].map((label) => (
            <span
              key={label}
              className="px-3 py-1.5 text-xs font-medium rounded-full glass glow-border"
            >
              {label}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton onMouseEnter={() => play('hover')} onClick={() => play('click')}>
            <a
              href="#projects"
              className="ripple px-6 py-3 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] text-white text-sm font-medium rounded-xl hover:shadow-lg transition-all duration-300 active:scale-[0.98] neon-glow"
            >
              View Projects
            </a>
          </MagneticButton>
          <MagneticButton onMouseEnter={() => play('hover')} onClick={() => play('click')}>
            <button
              onClick={() => setCvOpen(true)}
              className="ripple px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 active:scale-[0.98] flex items-center gap-2 glass glow-border"
            >
              <FileText size={16} />
              View CV
            </button>
          </MagneticButton>
          <MagneticButton onMouseEnter={() => play('hover')} onClick={() => play('click')}>
            <a
              href="#contact"
              className="ripple px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 glass glow-border"
            >
              Get in Touch
            </a>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex items-center justify-center gap-5 mt-12"
        >
          {[
            { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ram-yadav-a04963262/', label: 'LinkedIn' },
            { icon: GithubIcon, href: 'https://github.com/CodeWithRam3', label: 'GitHub' },
            { icon: Mail, href: 'mailto:yram75219@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 glass glow-border hover:neon-glow"
              style={{ color: 'var(--color-text-muted)' }}
              aria-label={label}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      <TechRing />

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce transition-colors"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <ArrowDown size={20} />
      </motion.a>

      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  )
}
