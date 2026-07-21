import SectionHeading from '../components/SectionHeading.jsx'
import TestimonialSlider from '../components/TestimonialSlider.jsx'
import FaqItem from '../components/FaqItem.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { faqs } from '../data/business.js'

export default function Testimonials() {
  const { t } = useLanguage()

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('testimonials.eyebrow')} title={t('testimonials.title')} subtitle={t('testimonials.subtitle')} />
        <TestimonialSlider />
      </div>

      <div className="max-w-3xl mx-auto px-5 md:px-8 mt-28">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-gold/80 uppercase mb-3">{t('faq.eyebrow')}</p>
          <h2 className="font-display text-3xl text-paper">{t('faq.title')}</h2>
        </Reveal>
        <div>
          {faqs.map((faq, i) => {
            const data = t(`faq.items.${faq.id}`)
            return <FaqItem key={faq.id} index={i} question={data.q} answer={data.a} />
          })}
        </div>
      </div>
    </div>
  )
}
