import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function ParallaxSection({ children, className = '', speed = 0.15, id }: { children: React.ReactNode; className?: string; speed?: number; id?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = innerRef.current
    if (!el) return

    const onScroll = () => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      const center = rect.top + rect.height / 2
      const viewportCenter = window.innerHeight / 2
      const offset = (center - viewportCenter) * speed
      el.style.transform = `translateY(${-offset}px)`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return (
    <motion.div
      ref={ref}
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden ${className}`}
    >
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </motion.div>
  )
}
