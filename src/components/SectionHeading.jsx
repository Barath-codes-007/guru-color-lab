import Reveal from './Reveal.jsx'

export default function SectionHeading({ frame, eyebrow, title, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <Reveal className={`flex flex-col ${alignClass} max-w-2xl ${align === 'left' ? '' : 'mx-auto'} mb-14`}>
      <div className="flex items-center gap-3 mb-4 font-mono text-xs tracking-[0.3em] text-gold/80 uppercase">
        {frame && <span className="border border-gold/40 rounded px-1.5 py-0.5">{frame}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-paper">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-paper/60 leading-relaxed">{subtitle}</p>}
    </Reveal>
  )
}
