import React from 'react'

const DEFAULT_ITEMS = [
  {
    id: 'xau',
    badge: 'XAU/USD',
    text: 'Системный разбор золота на сессиях Лондона и Нью-Йорка',
  },
  {
    id: 'risk',
    badge: 'RISK',
    text: 'Жёсткий риск-менеджмент и работа с проп-счетами без тильта',
  },
  {
    id: 'practice',
    badge: 'LIVE',
    text: 'Еженедельные разборы реальных сделок и структуры рынка',
  },
  {
    id: 'winter',
    badge: 'WINTER',
    text: 'Зимний поток практикума EL TRADE — места в группе ограничены',
  },
]

export default function MarqueeTicker({
  items = DEFAULT_ITEMS,
  speedSeconds = 30,
  className = '',
  children,
}) {
  const renderTrackContent = (copyIndex) => {
    if (children) {
      return children
    }

    return items.map((item, idx) => (
      <div
        key={`${copyIndex}-${item.id || idx}`}
        className="flex shrink-0 items-center gap-3 px-6"
      >
        {item.badge && (
          <span className="font-mono text-[11px] font-bold tracking-widest text-amber-400 uppercase">
            {item.badge}
          </span>
        )}
        <span className="text-xs font-medium text-zinc-300 sm:text-sm">
          {item.text}
        </span>
        <span
          aria-hidden="true"
          className="ml-3 h-1 w-1 rounded-full bg-amber-400/50"
        />
      </div>
    ))
  }

  return (
    <div
      className={`group relative w-full overflow-hidden border-y border-white/10 bg-zinc-950/60 py-3 transition-colors ${className}`}
    >
      <style>{`
        @keyframes eltrade-marquee-right {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }
      `}</style>

      {/* Плавное растворение по краям под фон страницы */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#09090b] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#09090b] to-transparent sm:w-24" />

      <div
        style={{
          animation: `eltrade-marquee-right ${speedSeconds}s linear infinite`,
        }}
        className="flex w-max will-change-transform group-hover:[animation-play-state:paused]"
      >
        <div className="flex shrink-0 items-center">
          {renderTrackContent('a')}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {renderTrackContent('b')}
        </div>
      </div>
    </div>
  )
}
