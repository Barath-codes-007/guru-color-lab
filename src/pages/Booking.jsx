import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { services } from '../data/business.js'
import { emailjsConfig, isEmailjsConfigured } from '../utils/emailjs.js'

const initialForm = { name: '', phone: '', email: '', service: '', date: '', location: '', message: '' }

export default function Booking() {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      if (isEmailjsConfigured()) {
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.bookingTemplateId,
          form,
          emailjsConfig.publicKey
        )
      }
      setStatus('sent')
      setForm(initialForm)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <SectionHeading frame="—" eyebrow={t('booking.eyebrow')} title={t('booking.title')} subtitle={t('booking.subtitle')} />

        <Reveal className="rounded-2xl border border-ink-line bg-ink-panel p-8 md:p-10">
          {status === 'sent' ? (
            <p className="text-center text-gold py-10">{t('booking.success')}</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label={t('booking.name')} name="name" value={form.name} onChange={handleChange} required />
                <Field label={t('booking.phone')} name="phone" type="tel" value={form.phone} onChange={handleChange} required />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label={t('booking.email')} name="email" type="email" value={form.email} onChange={handleChange} required />
                <div>
                  <label className="block text-xs text-paper/50 mb-2" htmlFor="service">{t('booking.service')}</label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-paper focus:border-gold outline-none transition-colors"
                  >
                    <option value="">{t('booking.selectService')}</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {t(`services.items.${s.id}.title`)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label={t('booking.date')} name="date" type="date" value={form.date} onChange={handleChange} required />
                <Field label={t('booking.location')} name="location" value={form.location} onChange={handleChange} required />
              </div>
              <div>
                <label className="block text-xs text-paper/50 mb-2" htmlFor="message">{t('booking.message')}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-paper focus:border-gold outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-semibold text-ink hover:bg-gold-bright hover:shadow-gold transition-all disabled:opacity-60"
              >
                <Send size={15} /> {status === 'sending' ? '…' : t('booking.submit')}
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
  )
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
        className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-paper focus:border-gold outline-none transition-colors [color-scheme:dark]"
      />
    </div>
  )
}
