import { MessageCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { business } from '../data/business.js'

export default function WhatsAppFloat() {
  const { t } = useLanguage()
  const message = encodeURIComponent('Hi Guru Color Lab, I would like to enquire about a shoot.')

  return (
    <a
      href={`https://wa.me/${business.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-[9995] flex items-center gap-2 rounded-full bg-[#25D366] text-ink pl-3.5 pr-4 py-3.5 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] hover:scale-105 transition-transform"
      aria-label={t('common.whatsapp')}
    >
      <MessageCircle size={22} fill="#0a0a0b" className="text-ink" strokeWidth={0} />
      <span className="hidden sm:inline text-sm font-semibold">{t('common.whatsapp')}</span>
    </a>
  )
}
