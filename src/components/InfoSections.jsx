import React from 'react'

const ADVANTAGES = [
  {
    number: '01',
    title: 'Максимальная ликвидность',
    description:
      'Золото — один из самых ликвидных инструментов мира. Мгновенное исполнение ордеров без проскальзываний на рабочих объёмах и предсказуемые зоны интереса крупных игроков.',
  },
  {
    number: '02',
    title: 'Чёткие сессионные импульсы',
    description:
      'Основная волатильность формируется в понятные окна — на открытии Лондона и Нью-Йорка. Не нужно сидеть у монитора сутками: достаточно 2–3 часов в день.',
  },
  {
    number: '03',
    title: 'Глубокая фокусировка',
    description:
      'Вместо распыления на 20 валютных пар вы досконально изучаете характер одного актива — его реакцию на новости ФРС, уровни ликвидности и ложные пробои.',
  },
  {
    number: '04',
    title: 'Потенциал Risk / Reward',
    description:
      'Дневной ход XAU/USD позволяет забирать движения с соотношением прибыли к риску от 1:3 и выше даже при консервативном стоп-лоссе.',
  },
]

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
    <div id="about" className="divide-y divide-white/10">
      {/* БЛОК 1: Почему именно золото XAU/USD */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Фокус на одном активе
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Почему профессионалы выбирают торговлю на золоте
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              XAU/USD сочетает в себе высокую динамику и чёткую реакцию на
              макроэкономику. Когда вы понимаете логику этого инструмента, вам
              больше не нужны десятки графиков.
            </p>
          </div>

          {/* Адаптивная сетка: 1 колонка на телефоне, 2 на планшете, 4 на десктопе */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((item) => (
              <div
                key={item.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition hover:border-amber-400/40 hover:bg-zinc-900/90"
              >
                <div>
                  <span className="inline-block font-mono text-sm font-bold text-amber-400">
                    {item.number}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white transition group-hover:text-amber-300">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-0.5 w-10 rounded-full bg-amber-400/30 transition-all duration-300 group-hover:w-full group-hover:bg-amber-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* БЛОК 2: Как устроена система обучения */}
      <section className="relative py-16 sm:py-24">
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
    </div>
  )
}
