import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { MapPin, Clock, Phone, MessageCircle, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { business } from '../data/business.js'
import { emailjsConfig, isEmailjsConfigured } from '../utils/emailjs.js'

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      if (isEmailjsConfigured()) {
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.contactTemplateId,
          form,
          emailjsConfig.publicKey
        )
      }
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('contact.eyebrow')} title={t('contact.title')} subtitle={t('contact.subtitle')} />

        <div className="grid lg:grid-cols-2 gap-10">
          <Reveal className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-ink-line h-72">
              <iframe
                title="Guru Color Lab location"
                src={`https://www.google.com/maps?q=${business.mapEmbedQuery}&output=embed`}
                className="w-full h-full grayscale-[30%] contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="rounded-2xl border border-ink-line bg-ink-panel p-6 space-y-5">
              <InfoRow icon={<MapPin size={17} />} label={t('contact.addressLabel')} value={business.address} />
              <InfoRow
                icon={<Clock size={17} />}
                label={t('contact.hoursLabel')}
                value={business.hours.map((h) => `${h.day}: ${h.time}`).join(' · ')}
              />
              <InfoRow icon={<Phone size={17} />} label={t('contact.phoneLabel')} value={business.phone} href={`tel:+${business.phoneRaw}`} />
              <InfoRow icon={<MessageCircle size={17} />} label={t('contact.whatsappLabel')} value={business.phone} href={`https://wa.me/${business.whatsapp}`} />
            </div>

            <div className="flex gap-3">
              <a
                href={`tel:+${business.phoneRaw}`}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-ink-line py-3 text-sm text-paper hover:border-gold hover:text-gold transition-colors"
              >
                <Phone size={16} /> {t('common.call')}
              </a>
              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3 text-sm font-semibold text-ink hover:bg-gold-bright transition-colors"
              >
                <MessageCircle size={16} /> {t('common.whatsapp')}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl border border-ink-line bg-ink-panel p-8">
            <h3 className="font-display text-xl text-paper mb-6">{t('contact.formTitle')}</h3>
            {status === 'sent' ? (
              <p className="text-sm text-gold py-8 text-center">{t('contact.sent')}</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Field label={t('contact.name')} name="name" value={form.name} onChange={handleChange} required />
                <Field label={t('contact.email')} name="email" type="email" value={form.email} onChange={handleChange} required />
                <Field label={t('contact.phone')} name="phone" type="tel" value={form.phone} onChange={handleChange} required />
                <div>
                  <label className="block text-xs text-paper/50 mb-2" htmlFor="message">{t('contact.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-paper focus:border-gold outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-semibold text-ink hover:bg-gold-bright transition-colors disabled:opacity-60"
                >
                  <Send size={15} /> {status === 'sending' ? '…' : t('contact.send')}
                </button>
                {status === 'error' && (
                  <p className="text-xs text-red-400 text-center">
                    Something went wrong — please WhatsApp us directly instead.
                  </p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-3">
      <span className="text-gold mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-paper/45">{label}</p>
        <p className="text-sm text-paper/85 mt-0.5">{value}</p>
      </div>
    </div>
  )
  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
        {content}
      </a>
    )
  }
  return content
}

function Field({ label, name, type = 'text', value, onChange, required }) {
  return (
    <div>
      <label className="block text-xs text-paper/50 mb-2" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-paper focus:border-gold outline-none transition-colors"
      />
    </div>
  )
}
