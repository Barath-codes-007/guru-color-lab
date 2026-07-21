import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ images, activeIndex, onClose, onNavigate }) {
  const handleKey = useCallback(
    (e) => {
      if (activeIndex === null) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length)
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length)
    },
    [activeIndex, images.length, onClose, onNavigate]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  if (activeIndex === null) return null
  const image = images[activeIndex]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9996] bg-ink/96 backdrop-blur-sm flex items-center justify-center px-4"
        role="dialog"
        aria-modal="true"
        aria-label="Image viewer"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 h-11 w-11 flex items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink transition-colors"
          aria-label="Close image viewer"
        >
          <X size={20} />
        </button>

        <button
          onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
          className="absolute left-3 md:left-8 h-11 w-11 flex items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft size={20} />
        </button>

        <motion.img
          key={image.id}
          src={image.src}
          alt=""
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="max-h-[82vh] max-w-[88vw] rounded-lg object-contain shadow-card"
        />

        <button
          onClick={() => onNavigate((activeIndex + 1) % images.length)}
          className="absolute right-3 md:right-8 h-11 w-11 flex items-center justify-center rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ink transition-colors"
          aria-label="Next image"
        >
          <ChevronRight size={20} />
        </button>

        <span className="absolute bottom-6 font-mono text-xs tracking-widest text-gold/70">
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
      </motion.div>
    </AnimatePresence>
  )
}
