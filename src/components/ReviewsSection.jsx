import React, { useState } from 'react'

const REVIEWS = [
  {
    id: 1,
    author: 'Данияр М.',
    courseTag: 'Pro-система',
    result: '+14.8% к депозиту за 2 месяца',
    date: 'Ноябрь 2026',
    text: 'До курса торговал всё подряд и постоянно ловил стопы на золоте во время открытия Америки. Здесь научился ждать снятия ликвидности и не лезть в рынок без подтверждения. За последний месяц закрыл 11 сделок в плюс из 15.',
  },
  {
    id: 2,
    author: 'Максим К.',
    courseTag: 'Фундамент',
    result: 'Собрал свой торговый алгоритм',
    date: 'Октябрь 2026',
    text: 'Пришёл вообще с нуля, боялся волатильности XAU/USD. Очень круто разложили риск-менеджмент и сессии. Теперь трачу на график максимум 2 часа вечером после работы и чётко знаю, где ставить стоп.',
  },
  {
    id: 3,
    author: 'Руслан Т.',
    courseTag: 'Наставничество',
    result: 'Сдал 1-ю и 2-ю фазу проп-счёта $50k',
    date: 'Ноябрь 2026',
    text: 'Брал личное наставничество, чтобы убрать тильт и пересиживание убытков. Совместные разборы на Лондоне полностью поменяли взгляд на график — прошёл челлендж на $50 000 без нарушения дневной просадки.',
  },
  {
    id: 4,
    author: 'Артём В.',
    courseTag: 'Pro-система',
    result: 'Средний R:R вырос с 1:1.2 до 1:3.4',
    date: 'Сентябрь 2026',
    text: 'Самое ценное — живые брифинги и разбор каждого скриншота куратором. Раньше закрывал прибыль слишком рано, а убытки держал до последнего. Сейчас работаю строго по чек-листу.',
  },
]

const FILTERS = ['Все', 'Фундамент', 'Pro-система', 'Наставничество']

export default function ReviewsSection() {
  const [activeFilter, setActiveFilter] = useState('Все')

  const filteredReviews =
    activeFilter === 'Все'
      ? REVIEWS
      : REVIEWS.filter((r) => r.courseTag === activeFilter)

  return (
    <section
      id="reviews"
      className="border-t border-white/10 bg-zinc-900/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок + фильтры */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Результаты учеников
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Отзывы тех, кто уже торгует по системе
            </h2>
          </div>

          {/* Кнопки фильтрации */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-amber-400 text-zinc-950'
                    : 'border border-white/10 bg-zinc-900 text-zinc-300 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Сетка отзывов */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/80 p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400">
                    {review.result}
                  </span>
                  <span className="text-xs text-zinc-500">{review.date}</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  «{review.text}»
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="font-bold text-white">{review.author}</div>
                <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-amber-300">
                  Курс: {review.courseTag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
