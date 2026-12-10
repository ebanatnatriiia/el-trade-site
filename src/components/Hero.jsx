import React, { useState } from 'react'

const TIMEFRAMES = [
  {
    label: 'H1',
    price: '2 748.60',
    change: '+1.42%',
    entry: '2 731.00',
    sl: '2 724.50',
    tp: '2 754.00',
    rr: '1 : 3.5',
    points:
      'M0,125 L45,118 L85,122 L125,96 L165,102 L210,72 L255,78 L305,42 L350,48 L400,18',
  },
  {
    label: 'H4',
    price: '2 748.60',
    change: '+3.18%',
    entry: '2 705.00',
    sl: '2 690.00',
    tp: '2 765.00',
    rr: '1 : 4.0',
    points:
      'M0,135 L50,128 L100,108 L150,114 L200,84 L250,65 L300,70 L350,35 L400,14',
  },
  {
    label: 'D1',
    price: '2 748.60',
    change: '+6.85%',
    entry: '2 640.00',
    sl: '2 612.00',
    tp: '2 780.00',
    rr: '1 : 5.0',
    points: 'M0,140 L60,120 L115,126 L175,92 L230,86 L290,54 L345,38 L400,12',
  },
]

const STATS = [
  { value: '6+ лет', label: 'фокуса исключительно на XAU/USD' },
  { value: '1 : 3.4', label: 'средний риск-профиль сделок' },
  { value: '1 200+', label: 'выпускников прошли практику' },
]

export default function Hero() {
  const [activeTf, setActiveTf] = useState(TIMEFRAMES[0])

  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Фоновая сетка и золотое радиальное свечение */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Левая колонка: оффер, кнопки, ключевые цифры */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-medium text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Специализация: рынок золота • XAU/USD
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
              Системный трейдинг на{' '}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                золоте
              </span>{' '}
              без хаоса и угадывания
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Обучаем читать ликвидность, структуру рынка и сессионные импульсы
              XAU/USD. От первых шагов и риск-менеджмента до сопровождения
              реальных сделок с наставниками.
            </p>

            {/* Кнопки призыва к действию */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/15 transition hover:bg-amber-300 sm:text-base"
              >
                Выбрать программу обучения
                <span aria-hidden="true">→</span>
              </a>

              <a
                href="#enroll"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-amber-400/40 hover:bg-white/10 hover:text-white sm:text-base"
              >
                Получить консультацию
              </a>
            </div>

            {/* Мини-статистика */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-6">
              {STATS.map((item) => (
                <div key={item.label}>
                  <div className="text-2xl font-extrabold text-amber-400 sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-zinc-400 sm:text-sm">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Правая колонка: интерактивная карточка сетапа XAU/USD */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-zinc-900/80 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              {/* Верхняя строка терминала */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white sm:text-lg">
                      XAU / USD
                    </span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-400">
                      {activeTf.change}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Gold Spot / US Dollar
                  </p>
                </div>

                {/* Переключатель таймфреймов */}
                <div className="flex items-center rounded-lg border border-white/10 bg-zinc-950 p-1">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf.label}
                      type="button"
                      onClick={() => setActiveTf(tf)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition ${
                        activeTf.label === tf.label
                          ? 'bg-amber-400 text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tf.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Текущая котировка */}
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-zinc-500">
                    Котировка
                  </span>
                  <div className="font-mono text-2xl font-bold text-white sm:text-3xl">
                    ${activeTf.price}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  London / NY Session
                </span>
              </div>

              {/* Векторный график */}
              <div className="mt-4 overflow-hidden rounded-xl border border-white/5 bg-zinc-950/90 p-3">
                <svg
                  viewBox="0 0 400 150"
                  className="h-36 w-full overflow-visible sm:h-40"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#fbbf24"
                        stopOpacity="0.32"
                      />
                      <stop
                        offset="100%"
                        stopColor="#fbbf24"
                        stopOpacity="0.0"
                      />
                    </linearGradient>
                  </defs>

                  {/* Горизонтальные уровни */}
                  <line
                    x1="0"
                    y1="35"
                    x2="400"
                    y2="35"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0"
                    y1="80"
                    x2="400"
                    y2="80"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0"
                    y1="125"
                    x2="400"
                    y2="125"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 4"
                  />

                  {/* Заливка под графиком */}
                  <path
                    d={`${activeTf.points} L400,150 L0,150 Z`}
                    fill="url(#goldArea)"
                  />

                  {/* Линия цены */}
                  <path
                    d={activeTf.points}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Параметры торгового сетапа */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-lg border border-white/5 bg-zinc-950/70 p-2.5">
                  <div className="text-[11px] text-zinc-500">Точка входа</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-zinc-200">
                    {activeTf.entry}
                  </div>
                </div>
                <div className="rounded-lg border border-white/5 bg-zinc-950/70 p-2.5">
                  <div className="text-[11px] text-zinc-500">Stop Loss</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-rose-400">
                    {activeTf.sl}
                  </div>
                </div>
                <div className="rounded-lg border border-white/5 bg-zinc-950/70 p-2.5">
                  <div className="text-[11px] text-zinc-500">Take Profit</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-emerald-400">
                    {activeTf.tp}
                  </div>
                </div>
                <div className="rounded-lg border border-amber-400/20 bg-amber-400/5 p-2.5">
                  <div className="text-[11px] text-amber-300/80">
                    Risk / Reward
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-amber-400">
                    {activeTf.rr}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
