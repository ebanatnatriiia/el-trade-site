import React, { useState } from 'react'

const DEFAULT_CONFIG = {
  eyebrow: 'ПАРТНЁРСКАЯ ПЛОЩАДКА ДЛЯ XAU/USD',
  title: 'Торговый счёт на Libertex по ссылке сообщества',
  description:
    'Если вам нужна платформа для отработки логики по золоту и валютным парам, можно открыть счёт по нашей реферальной ссылке или применить промокод при регистрации.',
  promoCode: 'ELTRADE',
  referralUrl: 'https://libertex.org/', // Замени на свою актуальную реферальную ссылку
  ctaText: 'Открыть счёт в Libertex',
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
  const [copied, setCopied] = useState(false)

  const data = { ...DEFAULT_CONFIG, ...config }

  const handleCopyCode = async () => {
    if (!data.promoCode) return
    try {
      await navigator.clipboard.writeText(data.promoCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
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

            {/* Правая часть: промокод + кнопка перехода */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-5 sm:p-6">
                {data.promoCode && (
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      Промокод при регистрации
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-amber-400/5 px-4 py-3">
                      <span className="font-mono text-base font-extrabold tracking-widest text-amber-300 sm:text-lg">
                        {data.promoCode}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-amber-400/40 hover:text-amber-300"
                      >
                        {copied ? 'Скопировано' : 'Копировать'}
                      </button>
                    </div>
                  </div>
                )}

                <a
                  href={data.referralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/10 transition hover:bg-amber-300"
                >
                  {data.ctaText}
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
