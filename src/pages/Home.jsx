import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/Hero.jsx'
import Counter from '../components/Counter.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import TestimonialSlider from '../components/TestimonialSlider.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { services, galleryImages, business } from '../data/business.js'

const stats = [
  { to: 4200, suffix: '+', key: 'clients' },
  { to: 6800, suffix: '+', key: 'projects' },
  { to: new Date().getFullYear() - business.established, suffix: '', key: 'years' },
  { to: 12, suffix: '+', key: 'team' }
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <>
      <Hero />

      {/* Counters */}
      <section className="border-y border-ink-line bg-ink-soft">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <Reveal key={s.key} className="text-center">
              <p className="font-display text-3xl md:text-4xl text-gold">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs md:text-sm text-paper/55 tracking-wide">{t(`counters.${s.key}`)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
        <SectionHeading frame="01" eyebrow={t('services.eyebrow')} title={t('services.title')} subtitle={t('services.subtitle')} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
        <Reveal className="flex justify-center mt-12">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-bright transition-colors">
            {t('services.viewAll')} <ArrowRight size={15} />
          </Link>
        </Reveal>
      </section>

      {/* Gallery teaser */}
      <section className="bg-ink-soft border-y border-ink-line py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionHeading frame="02" eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} subtitle={t('gallery.subtitle')} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.slice(0, 8).map((img, i) => (
              <Reveal key={img.id} delay={(i % 4) * 0.06} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                <div className="relative rounded-lg overflow-hidden border border-ink-line aspect-square group">
                  <img
                    src={img.src}
                    loading="lazy"
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="flex justify-center mt-12">
            <Link to="/gallery" className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-bright transition-colors">
              {t('hero.ctaGallery')} <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-24">
        <SectionHeading frame="03" eyebrow={t('testimonials.eyebrow')} title={t('testimonials.title')} subtitle={t('testimonials.subtitle')} />
        <TestimonialSlider />
      </section>

      {/* CTA banner */}
      <section className="relative overflow-hidden border-t border-ink-line">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink-panel via-ink to-ink-panel" />
        <div className="absolute -top-24 right-1/4 h-64 w-64 bg-gold/15 blur-[100px]" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 py-24 text-center">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl text-paper mb-5">
              {t('hero.title1')} <span className="text-gradient-gold italic">{t('hero.title2')}</span>
            </h2>
            <p className="text-paper/60 mb-9 max-w-xl mx-auto">{t('booking.subtitle')}</p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink hover:bg-gold-bright hover:shadow-gold transition-all"
            >
              {t('nav.bookNow')} <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
