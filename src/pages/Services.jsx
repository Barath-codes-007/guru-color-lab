import { useState, useMemo } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { services } from '../data/business.js'

const categories = ['all', 'wedding', 'baby', 'birthday', 'portrait', 'printing', 'album', 'drone']

export default function Services() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () => (filter === 'all' ? services : services.filter((s) => s.category === filter)),
    [filter]
  )

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('services.eyebrow')} title={t('services.title')} subtitle={t('services.subtitle')} />

        <Reveal className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-xs font-mono tracking-wide uppercase transition-colors ${
                filter === cat
                  ? 'bg-gold text-ink'
                  : 'border border-ink-line text-paper/60 hover:border-gold hover:text-gold'
              }`}
            >
              {cat === 'all' ? t('gallery.filterAll') : cat}
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
