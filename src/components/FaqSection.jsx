import React, { useState } from 'react'

const FAQ_ITEMS = [
  {
    question:
      'Подойдёт ли обучение, если я никогда раньше не торговал золотом?',
    answer:
      'Да. В программе «XAU/USD: Фундамент и структура золота» мы начинаем с настройки рабочего пространства, понимания котировок, спредов, кредитного плеча и базовой логики движения цены. Практику начинаем строго на демо-счёте или минимальном объёме без риска для основного капитала.',
  },
  {
    question: 'Сколько времени в день нужно уделять графику?',
    answer:
      'Наша торговая система построена вокруг открытия Лондонской и Нью-Йоркской сессий. В среднем достаточно 1.5–3 часов в день на разметку сценария и ожидание подтверждения точки входа — сидеть у монитора круглосуточно не нужно.',
  },
  {
    question: 'Чем отличается оффлайн-формат от онлайн-обучения?',
    answer:
      'Программа, методика и разборы сделок идентичны. В оффлайн-формате занятия проходят вживую в нашем учебном классе с личным присутствием наставника. В онлайн-формате вы получаете доступ ко всем видеоурокам, живым эфирам перед сессиями и проверке домашних заданий в закрытом чате.',
  },
  {
    question: 'Какой минимальный депозит нужен для старта на реальном счёте?',
    answer:
      'На время обучения мы рекомендуем отрабатывать алгоритм на демо-счёте. После закрепления статистики для старта на реальном рынке достаточно комфортной для вас суммы от $200–$500 или прохождения отбора в проп-компании (Funded-счета).',
  },
  {
    question: 'Даёте ли вы торговые сигналы «кнопка бабло»?',
    answer:
      'Нет. Наша цель — научить вас самостоятельно читать рынок золота, управлять рисками и принимать решения по алгоритму. На совместных сессиях мы разбираем сценарии и логику входа, чтобы вы могли стабильно торговать без зависимости от чужих сигналов.',
  },
  {
    question: 'Остаются ли записи занятий и доступ к материалам после курса?',
    answer:
      'Да, все записи эфиров, методические пособия и торговые чек-листы остаются в вашем личном доступе после завершения потока, чтобы вы могли возвращаться к ним в любой момент.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  function toggleItem(idx) {
    setOpenIndex((prev) => (prev === idx ? -1 : idx))
  }

  return (
    <section id="faq" className="border-t border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Левая колонка */}
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Вопросы и ответы
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Часто задаваемые вопросы
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Собрали ответы на главные вопросы об обучении, форматах и торговле
              на XAU/USD.
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
              <div className="text-sm font-bold text-white">
                Остались вопросы?
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Напишите нам в форме записи выше — куратор подскажет, какая
                программа подойдёт именно вам.
              </p>
              <a
                href="#enroll"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 transition hover:text-amber-300"
              >
                <span>Задать вопрос куратору</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Правая колонка: аккордеон */}
          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition ${
                    isOpen
                      ? 'border-amber-400/40 bg-zinc-900/90'
                      : 'border-white/10 bg-zinc-900/40 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-bold text-white sm:text-base">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-sm font-bold transition ${
                        isOpen
                          ? 'rotate-45 border-amber-400 bg-amber-400 text-zinc-950'
                          : 'border-white/15 bg-white/5 text-zinc-300'
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-zinc-400 sm:px-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
