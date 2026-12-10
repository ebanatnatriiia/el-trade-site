import React, { useState } from 'react'

const NEWS_ITEMS = [
  {
    id: 'fed-rates-gold',
    category: 'Макроанализ XAU/USD',
    date: '08 дек 2026',
    readTime: '3 мин чтения',
    title:
      'Реакция золота на сигналы ФРС: на что смотреть перед открытием Нью-Йорка',
    summary:
      'Разбираем ключевые уровни ликвидности выше локальных максимумов и сценарии поведения XAU/USD при смене тональности комментариев по ставкам.',
    fullText:
      'Перед публикацией макроэкономических данных и комментариев по ставкам золото традиционно снимает ближнюю ликвидность по обе стороны азиатского и европейского диапазонов. На старших таймфреймах (H4 и D1) важно оценивать не единичную свечу, а то, закрепляется ли цена за ключевыми зонами спроса и предложения. Для внутридневной работы безопаснее дождаться первичного импульса, формирования структуры на M15 и только после этого искать вход по тренду с чётким стоп-лоссом за зоной слома.',
  },
  {
    id: 'london-session-liquidity',
    category: 'Торговая практика',
    date: '03 дек 2026',
    readTime: '4 мин чтения',
    title: 'Как не попасть в ловушку ложного пробоя на открытии Лондона',
    summary:
      'Типичная ошибка новичков — входить в пробой азиатского флэта на первой минуте сессии. Показываем логику работы через снятие стопов.',
    fullText:
      'В азиатскую сессию золото часто формирует узкий диапазон, накапливая ордера участников. На старте европейской сессии маркет-мейкер нередко выносит край диапазона, собирая стопы тех, кто поставил их за очевидными максимумами или минимумами. Вместо входа на пике импульса мы оцениваем силу возврата цены внутрь структуры и ищем подтверждение на младшем таймфрейме с соотношением риска к прибыли не ниже 1:3.',
  },
  {
    id: 'new-cohort-december',
    category: 'События школы',
    date: '01 дек 2026',
    readTime: '2 мин чтения',
    title: 'Открыт набор в декабрьский поток практикума по XAU/USD',
    summary:
      'Обновили программу разборов реальных сессий, добавили больше практики по риск-менеджменту и работе с проп-счетами.',
    fullText:
      'В новом потоке мы усилили практическую часть: каждую неделю будем разбирать реальные сделки участников, отрабатывать сценарии открытия Лондона и Нью-Йорка и проверять ведение торгового журнала. Количество мест в группе ограничено, чтобы кураторы успевали давать детальный разбор каждому ученику.',
  },
]

export default function NewsSection() {
  const [selectedNews, setSelectedNews] = useState(null)

  return (
    <section id="news" className="border-t border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Лента и обзоры
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Новости рынка золота и обновления школы
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Короткие разборы рыночного контекста, торговых ошибок и анонсы новых
            потоков.
          </p>
        </div>

        {/* Сетка новостей: 1 колонка на мобилке, 3 на десктопе */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition hover:border-amber-400/40 hover:bg-zinc-900/90"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 font-semibold text-amber-300">
                    {item.category}
                  </span>
                  <span className="font-mono text-zinc-500">
                    {item.date} • {item.readTime}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-white sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 transition hover:text-amber-300"
                >
                  <span>Читать заметку</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Модальное окно чтения полной новости */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-zinc-900 p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-semibold text-amber-300">
                  {selectedNews.category}
                </span>
                <span className="font-mono text-zinc-400">
                  {selectedNews.date} • {selectedNews.readTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="Закрыть заметку"
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-white sm:text-2xl">
              {selectedNews.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {selectedNews.fullText}
            </p>

            <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <a
                href="#enroll"
                onClick={() => setSelectedNews(null)}
                className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 transition hover:bg-amber-300"
              >
                Записаться на обучение
              </a>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-400 transition hover:text-white"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
