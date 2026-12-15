import React from 'react'

const METHODOLOGY_STEPS = [
  {
    step: 'Этап 01',
    title: 'Структура рынка и ликвидность',
    text: 'Разбираем механику движения цены золота: где скапливаются стопы участников, как формируются трендовые и коррекционные фазы и как не входить против импульса.',
    tag: 'База и логика',
  },
  {
    step: 'Этап 02',
    title: 'Торговый алгоритм и риск-менеджмент',
    text: 'Собираем пошаговый чек-лист входа в сделку: расчёт объёма позиции, жёсткие правила фиксации убытков, перевод в безубыток и защита депозита от эмоций.',
    tag: 'Система и дисциплина',
  },
  {
    step: 'Этап 03',
    title: 'Живая торговля и разбор сделок',
    text: 'Совместные утренние брифинги перед сессиями, разбор ваших скриншотов с наставником и доведение торгового плана до автоматизма на реальном рынке.',
    tag: 'Практика в эфире',
  },
]

export default function InfoSections() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-amber-500/5 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Методология EL TRADE
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              От понимания графика к стабильной торговой системе
            </h2>
          </div>

          <p className="max-w-md text-sm text-zinc-400">
            Никакой «воды» из устаревших учебников — только прикладные
            инструменты, проверенные на живых сессиях XAU/USD.
          </p>
        </div>

        {/* 3 шага: в столбик на мобилке, 3 колонки на десктопе */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {METHODOLOGY_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold tracking-wider text-amber-400 uppercase">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.text}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>Доступ к материалам и записям разборов</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
