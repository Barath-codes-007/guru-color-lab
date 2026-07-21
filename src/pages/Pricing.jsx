import { Check } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { pricingPlans, business } from '../data/business.js'

export default function Pricing() {
  const { t } = useLanguage()
  const message = encodeURIComponent('Hi Guru Color Lab, I would like a quote for a package.')

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('pricing.eyebrow')} title={t('pricing.title')} subtitle={t('pricing.subtitle')} />

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan, i) => {
            const data = t(`pricing.plans.${plan.id}`)
            return (
              <Reveal key={plan.id} delay={i * 0.1} className="h-full">
                <div
                  className={`relative h-full flex flex-col rounded-2xl p-8 border transition-transform hover:-translate-y-1.5 ${
                    plan.featured
                      ? 'border-gold bg-gradient-to-b from-ink-panel to-ink shadow-gold'
                      : 'border-ink-line bg-ink-panel'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-ink">
                      {t('pricing.mostPopular')}
                    </span>
                  )}
                  <span className="font-mono text-xs text-gold/50">{plan.frame}</span>
                  <h3 className="font-display text-2xl text-paper mt-2">{data.name}</h3>
                  <p className="text-sm text-paper/50 mt-1">{data.tagline}</p>
                  <p className="mt-6 mb-1">
                    <span className="font-display text-3xl text-gold">{plan.price}</span>
                    <span className="text-paper/40 text-sm"> {plan.unit}</span>
                  </p>
                  <ul className="mt-6 space-y-3 flex-1">
                    {data.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-paper/70">
                        <Check size={16} className="text-gold shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/${business.whatsapp}?text=${message}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                      plan.featured
                        ? 'bg-gold text-ink hover:bg-gold-bright hover:shadow-gold'
                        : 'border border-ink-line text-paper hover:border-gold hover:text-gold'
                    }`}
                  >
                    {t('pricing.cta')}
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="text-center mt-10 text-xs text-paper/40">{t('pricing.note')}</Reveal>
      </div>
    </div>
  )
}
