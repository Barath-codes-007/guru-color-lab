import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function PrivacyPolicy() {
  const { t } = useLanguage()
  const sections = t('privacy.body')

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('privacy.eyebrow')} title={t('privacy.title')} align="left" />
        <p className="text-xs text-paper/40 -mt-8 mb-10 font-mono">{t('privacy.updated')}</p>
        <div className="space-y-10">
          {sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 0.05}>
              <h2 className="font-display text-xl text-gold mb-3">{s.h}</h2>
              <p className="text-sm text-paper/65 leading-relaxed">{s.p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
