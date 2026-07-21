import { ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Counter from '../components/Counter.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { business } from '../data/business.js'

export default function About() {
  const { t } = useLanguage()
  const years = new Date().getFullYear() - business.established

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('about.eyebrow')} title={t('about.title')} align="left" />

        <div className="grid lg:grid-cols-[1fr,0.85fr] gap-16 items-start">
          <Reveal className="space-y-5 text-paper/70 leading-relaxed">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-ink-line mt-8">
              <div>
                <p className="font-display text-2xl text-gold">{business.established}</p>
                <p className="text-xs text-paper/50 mt-1">{t('about.stat1')}</p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold"><Counter to={6800} suffix="+" /></p>
                <p className="text-xs text-paper/50 mt-1">{t('about.stat2')}</p>
              </div>
              <div>
                <p className="font-display text-2xl text-gold"><Counter to={4200} suffix="+" /></p>
                <p className="text-xs text-paper/50 mt-1">{t('about.stat3')}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative rounded-2xl overflow-hidden border border-ink-line aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1554080353-a576cf803bda?q=80&w=1000&auto=format&fit=crop"
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-gold/30 bg-ink/70 backdrop-blur-md p-5">
              <p className="font-display text-lg text-paper">{years}+ {t('counters.years')}</p>
              <p className="text-xs text-paper/60 mt-1">{business.owner}, {business.name}</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-24">
          <Reveal className="flex items-center gap-3 mb-10">
            <ShieldCheck className="text-gold" size={22} />
            <h3 className="font-display text-2xl text-paper">{t('about.valuesTitle')}</h3>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {t('about.values').map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} className="rounded-2xl border border-ink-line bg-ink-panel p-7">
                <span className="font-mono text-xs text-gold/60">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="font-display text-lg text-paper mt-3 mb-2">{v.title}</h4>
                <p className="text-sm text-paper/60 leading-relaxed">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
