import React from 'react'

const REVIEWS = [
  {
    id: 1,
    author: 'Азамат Т.',
    result: '+14.8% к депозиту за 2 месяца',
    date: 'Ноябрь 2026',
    text: 'До обучения входил в рынок на эмоциях и часто ловил стопы на золоте во время открытия Америки. Здесь научился ждать снятия ликвидности и не открывать сделку без подтверждения. За последний месяц закрыл 11 сделок в плюс из 15.',
  },
  {
    id: 2,
    author: 'Жасур К.',
    result: 'Собрал свой торговый алгоритм',
    date: 'Октябрь 2026',
    text: 'Пришёл почти с нуля и настороженно относился к резким движениям XAU/USD. Очень понятно разобрали сессии и расчёт риска. Теперь уделяю графику пару часов вечером и чётко вижу, где ставить стоп.',
  },
  {
    id: 3,
    author: 'Бектур С.',
    result: 'Прошёл две фазы проп-счёта $50k',
    date: 'Ноябрь 2026',
    text: 'Пошёл учиться, чтобы убрать тильт и привычку пересиживать просадку. Совместные разборы на лондонской сессии заметно выровняли подход — спокойно закрыл обе фазы на $50 000 без нарушения дневных лимитов.',
  },
  {
    id: 4,
    author: 'Сардор М.',
    result: 'Средний R:R вырос с 1:1.2 до 1:3.4',
    date: 'Сентябрь 2026',
    text: 'Больше всего помогли живые брифинги и разбор каждого скриншота. Раньше забирал крошечный плюс из страха отката, а убытки тянул слишком долго. Сейчас работаю по чётким правилам без суеты.',
  },
]

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-t border-white/10 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            Результаты учеников
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Отзывы тех, кто уже торгует по системе
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Реальный опыт участников, которые выстроили дисциплину на XAU/USD и
            перестали торговать наугад.
          </p>
        </div>

        {/* Сетка отзывов */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/40 p-6 transition duration-300 hover:border-amber-400/35 hover:bg-zinc-900/70 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {review.result}
                  </span>
                  <span className="text-xs text-zinc-500">{review.date}</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  «{review.text}»
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 font-mono text-xs font-bold text-amber-300">
                  {getInitials(review.author)}
                </div>
                <div className="text-sm font-bold text-white transition group-hover:text-amber-300">
                  {review.author}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
