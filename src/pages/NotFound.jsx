import { Link } from 'react-router-dom'
import { ArrowLeft, Aperture } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center pt-24">
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 text-gold"
      >
        <Aperture size={36} strokeWidth={1.2} />
      </motion.div>
      <p className="font-mono text-6xl text-gold/30 mb-4">{t('notFound.code')}</p>
      <h1 className="font-display text-3xl text-paper mb-3">{t('notFound.title')}</h1>
      <p className="text-paper/55 max-w-md mb-9">{t('notFound.subtitle')}</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:bg-gold-bright transition-colors"
      >
        <ArrowLeft size={16} /> {t('notFound.cta')}
      </Link>
    </div>
  )
}
