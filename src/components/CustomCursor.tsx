import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: 0, y: 0 })
  const ringPosRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const onMouse = (e: MouseEvent) => {
      posRef.current.x = e.clientX
      posRef.current.y = e.clientY
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }

    const onHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isClickable = target.closest('a, button, [role="button"], input, textarea')
      ring.classList.toggle('cursor-hover', !!isClickable)
    }

    const animate = () => {
      ringPosRef.current.x += (posRef.current.x - ringPosRef.current.x) * 0.12
      ringPosRef.current.y += (posRef.current.y - ringPosRef.current.y) * 0.12
      ring.style.transform = `translate(${ringPosRef.current.x - 16}px, ${ringPosRef.current.y - 16}px)`
      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouse)
    document.addEventListener('mouseover', onHover)
    requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouse)
      document.removeEventListener('mouseover', onHover)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[99999]"
        style={{
          backgroundColor: 'var(--color-accent)',
          transform: 'translate(-1px, -1px)',
          boxShadow: '0 0 10px var(--color-accent), 0 0 20px var(--color-accent)',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[99998] transition-all duration-200"
        style={{
          border: '1.5px solid var(--color-accent)',
          boxShadow: '0 0 15px rgba(139, 92, 246, 0.2)',
          transform: 'translate(0, 0)',
        }}
      />
    </>
  )
}
