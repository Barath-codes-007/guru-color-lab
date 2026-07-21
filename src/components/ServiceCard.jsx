import * as Icons from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import Reveal from './Reveal.jsx'

export default function ServiceCard({ service, index }) {
  const { t } = useLanguage()
  const Icon = Icons[service.icon] || Icons.Camera

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <div className="group relative h-full rounded-2xl border border-ink-line bg-ink-panel p-7 overflow-hidden transition-colors hover:border-gold/50">
        <div
          className="pointer-events-none absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gold-sweep blur-2xl"
          aria-hidden="true"
        />
        <div className="relative">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-ink text-gold mb-5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
            <Icon size={22} strokeWidth={1.6} />
          </div>
          <h3 className="font-display text-xl mb-2 text-paper">
            {t(`services.items.${service.id}.title`)}
          </h3>
          <p className="text-sm text-paper/60 leading-relaxed">
            {t(`services.items.${service.id}.desc`)}
          </p>
        </div>
        <span className="absolute bottom-4 right-5 font-mono text-[10px] tracking-widest text-gold/40">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </Reveal>
  )
}
