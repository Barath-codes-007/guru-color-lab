import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <motion.svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="32" cy="32" r="24" fill="none" stroke="#2a282e" strokeWidth="2" />
            <circle
              cx="32"
              cy="32"
              r="24"
              fill="none"
              stroke="#c9a24b"
              strokeWidth="2"
              strokeDasharray="40 110"
              strokeLinecap="round"
            />
          </motion.svg>
          <p className="mt-5 font-mono text-[11px] tracking-[0.35em] text-gold/80 uppercase">
            Guru Color Lab
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
