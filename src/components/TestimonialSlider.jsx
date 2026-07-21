import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { testimonials } from '../data/business.js'

export default function TestimonialSlider() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)

  const next = useCallback(() => setIndex((i) => (i + 1) % testimonials.length), [])
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return
    const timer = setInterval(next, 5500)
    return () => clearInterval(timer)
  }, [next])

  const item = testimonials[index]

  return (
    <div className="relative max-w-3xl mx-auto text-center">
      <Quote className="mx-auto mb-6 text-gold/40" size={36} strokeWidth={1.2} />
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-display text-xl sm:text-2xl leading-relaxed text-paper/90">
            “{t(`testimonials.quotes.${item.id}`)}”
          </p>
          <p className="mt-6 font-mono text-xs tracking-widest text-gold uppercase">
            {item.name} <span className="text-paper/40">— {item.role}</span>
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-center gap-4 mt-10">
        <button
          onClick={prev}
          className="h-10 w-10 flex items-center justify-center rounded-full border border-ink-line text-paper/70 hover:border-gold hover:text-gold transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={17} />
        </button>
        <div className="flex gap-2">
          {testimonials.map((tItem, i) => (
            <button
              key={tItem.id}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-gold' : 'w-1.5 bg-ink-line'}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="h-10 w-10 flex items-center justify-center rounded-full border border-ink-line text-paper/70 hover:border-gold hover:text-gold transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}
