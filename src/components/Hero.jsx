import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { business, galleryImages } from '../data/business.js'

const strip = [...galleryImages, ...galleryImages]

export default function Hero() {
  const { t } = useLanguage()
  const message = encodeURIComponent('Hi Guru Color Lab, I would like to enquire about a shoot.')

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Ambient gold light-leak, the signature motif */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/3 h-[420px] w-[220px] bg-gold/20 blur-[120px] animate-leak" aria-hidden="true" />
        <div className="absolute inset-0 grain-overlay" aria-hidden="true" />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-14 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs tracking-[0.35em] text-gold uppercase mb-6 flex items-center gap-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-blink" />
              {t('hero.eyebrow')}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl md:text-[4.2rem] text-paper"
            >
              {t('hero.title1')}
              <br />
              <span className="text-gradient-gold italic">{t('hero.title2')}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 max-w-lg text-paper/60 leading-relaxed"
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/booking"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink hover:bg-gold-bright hover:shadow-gold transition-all"
              >
                {t('hero.ctaBook')}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`https://wa.me/${business.whatsapp}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-line px-6 py-3.5 text-sm text-paper hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle size={16} /> {t('hero.ctaWhatsapp')}
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm text-paper/70 hover:text-gold transition-colors underline decoration-gold/30 underline-offset-4"
              >
                {t('hero.ctaGallery')}
              </Link>
            </motion.div>
          </div>

          {/* Vertical filmstrip, the hero's visual anchor */}
          <div className="relative h-[420px] md:h-[520px] rounded-2xl border border-ink-line bg-ink-panel overflow-hidden">
            <div className="absolute top-0 left-0 right-0 sprocket-strip z-10" />
            <div className="absolute bottom-0 left-0 right-0 sprocket-strip z-10" />
            <div className="absolute inset-0">
              <FilmColumn images={strip} />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 flex flex-col items-center gap-2 text-paper/40"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase">{t('hero.scroll')}</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function FilmColumn({ images }) {
  return (
    <div className="flex flex-col gap-3 p-3 animate-scroll-y">
      {[...images, ...images].map((img, i) => (
        <div key={`${img.id}-${i}`} className="relative shrink-0 rounded-md overflow-hidden border border-ink-line/60 aspect-[4/3]">
          <img src={img.src} loading="lazy" alt="" className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  )
}
