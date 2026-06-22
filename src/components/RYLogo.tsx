import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function RYLogo({ size = 40, animated = true }: { size?: number; animated?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!animated || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame = 0
    let animationId: number

    const draw = () => {
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cx = canvas.width / 2
      const cy = canvas.height / 2
      const r = size * 0.3

      for (let i = 0; i < 3; i++) {
        const angle = (frame * 0.02) + (i * Math.PI * 2 / 3)
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, r * 0.6)
        gradient.addColorStop(0, `rgba(139, 92, 246, ${0.15 - i * 0.03})`)
        gradient.addColorStop(1, 'rgba(139, 92, 246, 0)')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, r * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animationId)
  }, [size, animated])

  return (
    <motion.div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      {animated && (
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className="absolute inset-0"
        />
      )}
      <div className="relative flex items-center justify-center font-bold tracking-tight select-none"
        style={{
          fontSize: size * 0.38,
          fontFamily: "'Inter', sans-serif",
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        RY
      </div>
    </motion.div>
  )
}
