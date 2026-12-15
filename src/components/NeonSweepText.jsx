import React from 'react'
import { Link } from 'react-router-dom'

const DEFAULT_LINES = [
  'ПОКА ВЫ ЛИСТАЕТЕ',
  'ЭТУ СТРАНИЦУ — НАШИ УЧЕНИКИ',
  'ПОЛУЧАЮТ ВЫПЛАТЫ',
]

const DEFAULT_POINTS = [
  'Чёткая логика по XAU/USD вместо хаотичных входов',
  'Жёсткий риск-менеджмент и дисциплина на каждой сессии',
  'Разбор реальных сделок и ошибок вместе с практиками',
]

function scrollToEnroll() {
  setTimeout(() => {
    document.getElementById('enroll')?.scrollIntoView({
      behavior: 'smooth',
    })
  }, 0)
}

export default function NeonSweepText({
  eyebrow = 'СИСТЕМНЫЙ ПОДХОД К ЗОЛОТУ',
  lines = DEFAULT_LINES,
  subtitle = 'Хватит гадать по шуму на графике и сливать депозит на эмоциях. Соберите рабочую модель торговли золотом с понятными правилами входа и выхода.',
  points = DEFAULT_POINTS,
  ctaText = 'Забрать место на практикуме',
  durationSeconds = 4.5,
  showUnderline = true,
  className = '',
}) {
  const joinedText = lines.join(' ')

  return (
    <section
      className={`relative overflow-hidden border-t border-white/10 bg-zinc-950 py-16 sm:py-24 select-none ${className}`}
    >
      {/* Мягкое золотое свечение на фоне */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <style>{`
          @keyframes eltrade-neon-sweep {
            0% {
              background-position: -130% 0;
            }
            100% {
              background-position: 230% 0;
            }
          }

          @keyframes eltrade-bar-sweep {
            0% {
              transform: translateX(-110%);
            }
            100% {
              transform: translateX(260%);
            }
          }
        `}</style>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Левая колонка: неоновый заголовок со световым проходом */}
          <div className="lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
              <span className="font-mono text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                {eyebrow}
              </span>
            </div>

            <div className="relative inline-block max-w-full">
              {/* Базовый приглушённый слой */}
              <div
                aria-hidden="true"
                className="text-3xl leading-[1.08] font-black tracking-tight text-white/20 uppercase sm:text-5xl lg:text-6xl"
              >
                {lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>

              {/* Верхний слой: золотисто-белый световой блик сквозь буквы */}
              <div
                aria-label={joinedText}
                style={{
                  backgroundImage:
                    'linear-gradient(105deg, transparent 18%, rgba(251, 191, 36, 0.45) 36%, rgba(255, 255, 255, 0.98) 50%, rgba(251, 191, 36, 0.45) 64%, transparent 82%)',
                  backgroundSize: '220% 100%',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  WebkitTextFillColor: 'transparent',
                  animation: `eltrade-neon-sweep ${durationSeconds}s ease-in-out infinite`,
                  filter: 'drop-shadow(0 0 18px rgba(251, 191, 36, 0.28))',
                }}
                className="pointer-events-none absolute inset-0 text-3xl leading-[1.08] font-black tracking-tight uppercase sm:text-5xl lg:text-6xl will-change-[background-position]"
              >
                {lines.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>

              {/* Бегущая световая полоска под текстом */}
              {showUnderline && (
                <div className="mt-5 h-[2px] w-full max-w-lg overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{
                      animation: `eltrade-bar-sweep ${durationSeconds}s ease-in-out infinite`,
                    }}
                    className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-white will-change-transform"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Правая колонка: почему это откликается и куда нажать дальше */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/65 p-6 backdrop-blur-sm">
              <p className="text-sm leading-relaxed text-zinc-300">
                {subtitle}
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-xs text-zinc-300 sm:text-sm">
                {points.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/#enroll"
                onClick={scrollToEnroll}
                className="mt-6 flex w-full items-center justify-center rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/15 transition hover:bg-amber-300"
              >
                {ctaText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
