import { Link } from 'react-router-dom'
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail, Aperture } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { business, services } from '../data/business.js'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-ink-line bg-ink-soft">
      <div className="sprocket-strip opacity-60" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-gold">
              <Aperture size={17} strokeWidth={1.6} />
            </span>
            <span className="font-display text-lg">
              Guru <span className="text-gradient-gold">Color Lab</span>
            </span>
          </Link>
          <p className="text-sm text-paper/60 leading-relaxed">{t('footer.tagline')}</p>
          <div className="flex items-center gap-3 mt-5">
            <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="h-9 w-9 flex items-center justify-center rounded-full border border-ink-line text-paper/70 hover:text-gold hover:border-gold transition-colors">
              <Instagram size={16} />
            </a>
            <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="h-9 w-9 flex items-center justify-center rounded-full border border-ink-line text-paper/70 hover:text-gold hover:border-gold transition-colors">
              <Facebook size={16} />
            </a>
            <a href={business.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="h-9 w-9 flex items-center justify-center rounded-full border border-ink-line text-paper/70 hover:text-gold hover:border-gold transition-colors">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-base text-gold mb-4">{t('footer.quickLinks')}</h3>
          <ul className="space-y-2.5 text-sm text-paper/70">
            <li><Link to="/about" className="hover:text-gold transition-colors">{t('nav.about')}</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition-colors">{t('nav.gallery')}</Link></li>
            <li><Link to="/pricing" className="hover:text-gold transition-colors">{t('nav.pricing')}</Link></li>
            <li><Link to="/booking" className="hover:text-gold transition-colors">{t('nav.bookNow')}</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-gold transition-colors">{t('privacy.title')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold mb-4">{t('footer.ourServices')}</h3>
          <ul className="space-y-2.5 text-sm text-paper/70">
            {services.slice(0, 5).map((s) => (
              <li key={s.id}>
                <Link to="/services" className="hover:text-gold transition-colors">
                  {t(`services.items.${s.id}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold mb-4">{t('footer.getInTouch')}</h3>
          <ul className="space-y-3 text-sm text-paper/70">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> {business.address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-gold" />
              <a href={`tel:+${business.phoneRaw}`} className="hover:text-gold transition-colors">{business.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-gold" />
              <a href={`mailto:${business.email}`} className="hover:text-gold transition-colors">{business.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-paper/50">
          <p>© {year} {business.name}. {t('footer.rights')}</p>
          <p className="font-mono tracking-wide">est. {business.established} · vadakuthu, tamil nadu</p>
        </div>
      </div>
    </footer>
  )
}
