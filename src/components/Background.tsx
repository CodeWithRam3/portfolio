import { useEffect, useRef } from 'react'
import { GithubIcon, PythonIcon, JavaIcon, LinuxIcon, HTML5Icon, CSS3Icon, JavaScriptIcon, NodeJSIcon, MySQLIcon, DockerIcon, NetworkIcon, ShieldIcon, WiFiIcon, CloudIcon, ServerIcon } from './Icons'

const techIcons = [
  { Icon: GithubIcon, label: 'GitHub' },
  { Icon: PythonIcon, label: 'Python' },
  { Icon: JavaIcon, label: 'Java' },
  { Icon: LinuxIcon, label: 'Linux' },
  { Icon: HTML5Icon, label: 'HTML5' },
  { Icon: CSS3Icon, label: 'CSS3' },
  { Icon: JavaScriptIcon, label: 'JavaScript' },
  { Icon: NodeJSIcon, label: 'Node.js' },
  { Icon: MySQLIcon, label: 'MySQL' },
  { Icon: DockerIcon, label: 'Docker' },
  { Icon: NetworkIcon, label: 'Network' },
  { Icon: ShieldIcon, label: 'Security' },
  { Icon: WiFiIcon, label: 'WiFi' },
  { Icon: CloudIcon, label: 'Cloud' },
  { Icon: ServerIcon, label: 'Server' },
]

function FloatingIcons() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const positionsRef = useRef<{ x: number; y: number; size: number; speed: number; delay: number; opacity: number }[]>([])

  useEffect(() => {
    if (!containerRef.current) return
    const w = window.innerWidth
    const h = window.innerHeight
    positionsRef.current = techIcons.map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 20 + 16,
      speed: Math.random() * 0.3 + 0.1,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.15 + 0.08,
    }))

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / w - 0.5) * 2
      mouseRef.current.y = (e.clientY / h - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse, { passive: true })
    return () => window.removeEventListener('mousemove', onMouse)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const children = container.children
    let frame: number
    let start = Date.now()

    const animate = () => {
      const elapsed = (Date.now() - start) / 1000
      const mx = mouseRef.current.x * 20
      const my = mouseRef.current.y * 20

      for (let i = 0; i < children.length; i++) {
        const el = children[i] as HTMLElement
        const pos = positionsRef.current[i]
        if (!el || !pos) continue
        const drift = Math.sin(elapsed * pos.speed + pos.delay) * 25
        const drift2 = Math.cos(elapsed * pos.speed * 0.7 + pos.delay) * 20
        const rot = Math.sin(elapsed * pos.speed * 0.5 + pos.delay) * 15
        el.style.transform = `translate(${drift + mx * (pos.size / 30)}px, ${drift2 + my * (pos.size / 30)}px) rotate(${rot}deg)`
      }
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {techIcons.map(({ Icon, label }) => (
        <div
          key={label}
          className="absolute transition-opacity duration-1000"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0.1,
            willChange: 'transform',
          }}
        >
          <Icon size={20 + Math.random() * 16} />
        </div>
      ))}
    </div>
  )
}

interface Particle { x: number; y: number; vx: number; vy: number; radius: number; alpha: number; life: number; hue: number }

export default function Background({ theme }: { theme: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const orbRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })
  const rafRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    let w = window.innerWidth
    let h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    const particles: Particle[] = []

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    const onResize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)
    }

    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      const alpha = theme === 'dark' ? 0.08 : 0.05

      orbRef.current.targetX += (mouseRef.current.x - orbRef.current.targetX) * 0.04
      orbRef.current.targetY += (mouseRef.current.y - orbRef.current.targetY) * 0.04

      const g1 = ctx.createRadialGradient(
        orbRef.current.targetX, orbRef.current.targetY, 0,
        orbRef.current.targetX, orbRef.current.targetY, Math.min(w, h) * 0.5
      )
      g1.addColorStop(0, `rgba(139, 92, 246, ${alpha})`)
      g1.addColorStop(0.3, `rgba(6, 182, 212, ${alpha * 0.6})`)
      g1.addColorStop(0.6, `rgba(139, 92, 246, ${alpha * 0.3})`)
      g1.addColorStop(1, 'rgba(139, 92, 246, 0)')
      ctx.fillStyle = g1
      ctx.fillRect(0, 0, w, h)

      const g2 = ctx.createRadialGradient(
        w * 0.2, h * 0.8, 0,
        w * 0.2, h * 0.8, Math.min(w, h) * 0.3
      )
      g2.addColorStop(0, `rgba(6, 182, 212, ${alpha * 0.4})`)
      g2.addColorStop(1, 'rgba(6, 182, 212, 0)')
      ctx.fillStyle = g2
      ctx.fillRect(0, 0, w, h)

      if (particles.length < 60) {
        for (let i = 0; i < 3; i++) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.6,
            vy: -(Math.random() * 0.4 + 0.1),
            radius: Math.random() * 2.5 + 1,
            alpha: Math.random() * 0.4 + 0.1,
            life: 1,
            hue: Math.random() > 0.5 ? 260 : 190,
          })
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.002

        if (p.life <= 0 || p.y + p.radius < 0) {
          particles.splice(i, 1)
          continue
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${p.alpha * p.life})`
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
    }
  }, [theme])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ width: '100%', height: '100%' }}
      />
      <FloatingIcons />
    </>
  )
}
