import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface LightboxProps {
  images: { src: string; alt: string }[]
  index: number
  onClose: () => void
}

export default function Lightbox({ images, index, onClose }: LightboxProps) {
  const [current, setCurrent] = useState(index)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4"
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="relative max-w-4xl w-full"
        >
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            <span className="text-xs text-white/60 bg-black/40 px-2 py-1 rounded-lg">
              {current + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-black/40 text-white/80 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <img
            src={images[current].src}
            alt={images[current].alt}
            className="w-full h-auto rounded-2xl shadow-2xl"
            style={{ maxHeight: '80vh', objectFit: 'contain' }}
          />

          {images.length > 1 && (
            <>
              <button
                onClick={() => setCurrent(p => (p === 0 ? images.length - 1 : p - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center bg-black/40 text-white/80 hover:text-white transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setCurrent(p => (p === images.length - 1 ? 0 : p + 1))}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center bg-black/40 text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
