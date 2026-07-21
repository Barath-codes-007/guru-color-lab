import { useState, useMemo } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { galleryImages, galleryCategories } from '../data/business.js'

export default function Gallery() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('all')
  const [activeIndex, setActiveIndex] = useState(null)

  const filtered = useMemo(
    () => (filter === 'all' ? galleryImages : galleryImages.filter((img) => img.category === filter)),
    [filter]
  )

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} subtitle={t('gallery.subtitle')} />

        <Reveal className="flex flex-wrap justify-center gap-2 mb-12">
          {galleryCategories.map((cat) => (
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

        <div className="columns-2 md:columns-3 gap-4 [&>*]:mb-4">
          {filtered.map((img, i) => (
            <Reveal key={img.id} delay={(i % 6) * 0.05}>
              <button
                onClick={() => setActiveIndex(i)}
                className="block w-full rounded-lg overflow-hidden border border-ink-line group relative"
              >
                <img
                  src={img.src}
                  loading="lazy"
                  alt=""
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-3 right-3 font-mono text-[10px] tracking-widest text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        images={filtered}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  )
}
