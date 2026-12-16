import React, { useEffect, useId, useRef, useState } from 'react'

const STATS = [
  { value: '6+ лет', label: 'фокуса исключительно на XAU/USD' },
  { value: '1 : 3.4', label: 'средний риск-профиль сделок' },
  { value: '1 200+', label: 'выпускников прошли практику' },
]

function TradingViewDefaultMiniWidget({
  symbol = 'OANDA:XAUUSD',
  height = 240,
  dateRange = '1M',
  locale = 'ru',
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const widgetTarget = document.createElement('div')
    widgetTarget.className = 'tradingview-widget-container__widget'
    container.appendChild(widgetTarget)

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      symbol,
      width: '100%',
      height,
      locale,
      dateRange,
      colorTheme: 'dark',
      isTransparent: true,
      autosize: false,
      largeChartUrl: '',
    })

    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [symbol, height, dateRange, locale])

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container w-full overflow-hidden rounded-xl"
    />
  )
}

function TradingViewInteractiveCandles({
  symbol = 'OANDA:XAUUSD',
  interval = '60',
  height = 350,
  locale = 'ru',
}) {
  const containerRef = useRef(null)
  const rawId = useId()
  const widgetId = `tv_interactive_${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cancelled = false
    container.innerHTML = `<div id="${widgetId}" class="h-full w-full"></div>`

    const createWidget = () => {
      if (cancelled || !window.TradingView?.widget) return
      const target = document.getElementById(widgetId)
      if (!target) return
      target.innerHTML = ''

      new window.TradingView.widget({
        container_id: widgetId,
        symbol,
        interval,
        timezone: 'Etc/UTC',
        theme: 'dark',
        style: '1', // Японские свечи
        locale,
        enable_publishing: false,
        allow_symbol_change: false,
        hide_side_toolbar: false,
        save_image: false,
        calendar: false,
        support_host: 'https://www.tradingview.com',
        width: '100%',
        height,
        backgroundColor: 'rgba(9, 9, 11, 0)',
        gridColor: 'rgba(255, 255, 255, 0.05)',
        overrides: {
          'mainSeriesProperties.candleStyle.upColor': '#fbbf24',
          'mainSeriesProperties.candleStyle.downColor': '#ef4444',
          'mainSeriesProperties.candleStyle.borderUpColor': '#fbbf24',
          'mainSeriesProperties.candleStyle.borderDownColor': '#ef4444',
          'mainSeriesProperties.candleStyle.wickUpColor': '#fbbf24',
          'mainSeriesProperties.candleStyle.wickDownColor': '#ef4444',
        },
      })
    }

    if (window.TradingView?.widget) {
      createWidget()
    } else {
      let script = document.querySelector(
        'script[src="https://s3.tradingview.com/tv.js"]',
      )
      if (!script) {
        script = document.createElement('script')
        script.src = 'https://s3.tradingview.com/tv.js'
        script.type = 'text/javascript'
        script.async = true
        document.head.appendChild(script)
      }
      script.addEventListener('load', createWidget, { once: true })
    }

    return () => {
      cancelled = true
      if (container) container.innerHTML = ''
    }
  }, [symbol, interval, height, locale, widgetId])

  return (
    <div
      ref={containerRef}
      style={{ minHeight: height }}
      className="w-full overflow-hidden rounded-xl"
    />
  )
}

export default function Hero() {
  const [candlesMode, setCandlesMode] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenHeight, setFullscreenHeight] = useState(640)

  // Подстраиваем высоту графика под высоту окна в полноэкранном режиме
  useEffect(() => {
    if (!isFullscreen) return

    const updateHeight = () => {
      setFullscreenHeight(Math.max(420, window.innerHeight - 130))
    }

    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [isFullscreen])

  // Закрытие фуллскрина по Esc и блокировка прокрутки фона
  useEffect(() => {
    if (!isFullscreen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isFullscreen])

  const handleSwitchMode = (toCandles) => {
    setCandlesMode(toCandles)
    if (!toCandles) {
      setIsFullscreen(false)
    }
  }

  return (
    <>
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
                Обучаем читать ликвидность, структуру рынка и сессионные
                импульсы XAU/USD. От первых шагов и риск-менеджмента до
                сопровождения реальных сделок с наставниками.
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

            {/* Правая колонка: виджет TradingView с переключателем режима */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-white/10 bg-zinc-900/80 p-4 shadow-2xl backdrop-blur-md sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Live
                    </span>
                    <span className="text-xs text-zinc-500">•</span>
                    <span className="text-xs font-medium text-zinc-400">
                      {candlesMode ? 'Свечной график' : 'Обзор XAU/USD'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {candlesMode && !isFullscreen && (
                      <button
                        type="button"
                        onClick={() => setIsFullscreen(true)}
                        className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-zinc-950"
                      >
                        На весь экран
                      </button>
                    )}

                    <div
                      role="group"
                      aria-label="Режим отображения графика"
                      className="inline-flex rounded-lg border border-white/10 bg-zinc-950/80 p-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleSwitchMode(false)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                          !candlesMode
                            ? 'bg-amber-400 text-zinc-950'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Обзор
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchMode(true)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                          candlesMode
                            ? 'bg-amber-400 text-zinc-950'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Свечи
                      </button>
                    </div>
                  </div>
                </div>

                {!isFullscreen &&
                  (candlesMode ? (
                    <TradingViewInteractiveCandles
                      symbol="OANDA:XAUUSD"
                      interval="60"
                      height={350}
                      locale="ru"
                    />
                  ) : (
                    <TradingViewDefaultMiniWidget
                      symbol="OANDA:XAUUSD"
                      height={240}
                      dateRange="1M"
                      locale="ru"
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Полноэкранный режим для свечного графика */}
      {isFullscreen && candlesMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Полноэкранный свечной график XAU/USD"
          className="fixed inset-0 z-50 flex flex-col bg-zinc-950/95 p-3 backdrop-blur-md sm:p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-900/90 px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
              <span className="text-xs font-bold text-white sm:text-sm">
                XAU/USD • Свечной график
              </span>
              <span className="hidden text-xs text-zinc-500 sm:inline">
                (Esc для выхода)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSwitchMode(false)}
                className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-amber-400/40 hover:text-white"
              >
                К обзору
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-zinc-950 transition hover:bg-amber-300"
              >
                Свернуть
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-2 sm:p-3">
            <TradingViewInteractiveCandles
              symbol="OANDA:XAUUSD"
              interval="60"
              height={fullscreenHeight}
              locale="ru"
            />
          </div>
        </div>
      )}
    </>
  )
}
