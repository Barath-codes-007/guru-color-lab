import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Aperture, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext.jsx'
import { business } from '../data/business.js'

const navItems = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/gallery', key: 'gallery' },
  { to: '/pricing', key: 'pricing' },
  { to: '/testimonials', key: 'testimonials' },
  { to: '/contact', key: 'contact' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { t, lang, toggleLang } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  const linkClass = ({ isActive }) =>
    `relative text-sm tracking-wide transition-colors hover:text-gold ${
      isActive ? 'text-gold' : 'text-paper/85'
    }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[9990] transition-all duration-500 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-ink-line shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 h-[72px]" aria-label="Primary">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="Guru Color Lab home">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-gold transition-transform group-hover:rotate-45 duration-500">
            <Aperture size={18} strokeWidth={1.6} />
          </span>
          <span className="font-display text-lg leading-none">
            Guru <span className="text-gradient-gold">Color Lab</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink key={item.key} to={item.to} className={linkClass} end={item.to === '/'}>
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleLang}
            className="font-mono text-xs tracking-wider border border-ink-line rounded-full px-3 py-1.5 text-paper/80 hover:border-gold hover:text-gold transition-colors"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <a
            href={`tel:+${business.phoneRaw}`}
            className="flex items-center gap-2 text-sm text-paper/80 hover:text-gold transition-colors"
          >
            <Phone size={15} /> {business.phone}
          </a>
          <Link
            to="/booking"
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink hover:bg-gold-bright hover:shadow-gold transition-all"
          >
            {t('nav.bookNow')}
          </Link>
        </div>

        <button
          className="lg:hidden text-paper p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-ink/97 backdrop-blur-md border-t border-ink-line"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.key}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-base ${isActive ? 'text-gold' : 'text-paper/85'}`
                  }
                >
                  {t(`nav.${item.key}`)}
                </NavLink>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={toggleLang}
                  className="font-mono text-xs tracking-wider border border-ink-line rounded-full px-3 py-1.5 text-paper/80"
                >
                  {lang === 'en' ? 'தமிழ்' : 'EN'}
                </button>
                <Link
                  to="/booking"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink"
                >
                  {t('nav.bookNow')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
