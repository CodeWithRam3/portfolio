import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download } from 'lucide-react'

export default function CVModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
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
            className="relative w-full max-w-4xl h-[85vh] rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] shadow-2xl"
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
              <a
                href="/Ram_Yadav_CV.pdf"
                download="Ram_Yadav_CV.pdf"
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--bg-primary)]/80 text-[var(--color-text)] hover:text-[var(--color-text-heading)] hover:bg-[var(--color-surface-hover)] transition-colors"
                aria-label="Download CV"
              >
                <Download size={16} />
              </a>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-[var(--bg-primary)]/80 text-[var(--color-text)] hover:text-[var(--color-text-heading)] hover:bg-[var(--color-surface-hover)] transition-colors"
                aria-label="Close CV"
              >
                <X size={16} />
              </button>
            </div>
            <iframe
              src="/Ram_Yadav_CV.pdf"
              className="w-full h-full border-0"
              title="Ram Yadav CV"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
