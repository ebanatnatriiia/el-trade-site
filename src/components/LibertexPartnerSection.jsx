import React from 'react'

const DEFAULT_CONFIG = {
  eyebrow: 'ПАРТНЁРСКАЯ ПЛОЩАДКА ДЛЯ XAU/USD',
  title: 'Торговый счёт на Libertex по ссылке сообщества',
  description:
    'Если вам нужна удобная платформа для отработки логики по золоту и валютным парам, зарегистрируйте счёт по нашей партнёрской ссылке и приступайте к практике.',
  referralUrl: 'https://forexclub-ib.com/visit/?bta=78940&nci=22663',
  ctaText: 'Перейти и открыть счёт',
  ctaSubtext: 'Регистрация займёт пару минут по прямой ссылке сообщества',
  highlights: [
    'Быстрый старт и удобный терминал для анализа графиков',
    'Единый счёт под практикумы и разборы сессий',
    'Условия и бонусы зависят от юрисдикции и правил брокера',
  ],
}

export default function LibertexPartnerSection({
  config = DEFAULT_CONFIG,
  className = '',
}) {
  const data = {
    ...DEFAULT_CONFIG,
    ...config,
    referralUrl: config?.referralUrl || DEFAULT_CONFIG.referralUrl,
  }

  return (
    <section
      id="libertex"
      className={`border-t border-white/10 bg-zinc-950 py-14 sm:py-20 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-amber-400/25 bg-zinc-900/70 p-6 sm:p-10">
          {/* Мягкое золотое свечение в углу */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Левая часть: заголовок, описание и преимущества */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-bold tracking-wider text-amber-300 uppercase">
                {data.eyebrow}
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {data.title}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {data.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-zinc-400">
                {data.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Правая часть: карточка с переходом по реферальной ссылке */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-widest text-amber-400 uppercase">
                    LIBERTEX
                  </span>
                  <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                    Прямая ссылка
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {data.ctaSubtext}
                </p>

                <a
                  href={data.referralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/10 transition hover:bg-amber-300"
                >
                  <span>{data.ctaText}</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path d="M6 14L14 6" />
                    <path d="M7 6h7v7" />
                  </svg>
                </a>

                <p className="mt-3 text-[11px] leading-relaxed text-zinc-500">
                  Партнёрская ссылка. Торговля с плечом сопряжена с риском
                  потери средств; проверяйте актуальные условия на стороне
                  брокера.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
