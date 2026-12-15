import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function getTimeLeft(targetDate) {
  const diff = new Date(targetDate).getTime() - Date.now()
  if (Number.isNaN(diff) || diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(num) {
  return String(num).padStart(2, '0')
}

function isExternalUrl(url = '') {
  return /^https?:\/\//i.test(url.trim())
}

function scrollToHashIfPresent(url = '') {
  const hashIndex = url.indexOf('#')
  if (hashIndex === -1) return
  const id = url.slice(hashIndex + 1)
  if (!id) return

  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, 0)
}

const BANNER_THEMES = {
  promo: {
    wrapper:
      'border-amber-400/25 bg-gradient-to-r from-zinc-950 via-amber-950/35 to-zinc-950',
    glow: 'bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.14),transparent_70%)]',
    badge: 'border-amber-400/40 bg-amber-400/10 text-amber-300',
    dot: 'bg-amber-400',
    timerBox: 'border-amber-400/25 bg-zinc-900/90 text-amber-300',
    cta: 'bg-amber-400 text-zinc-950 hover:bg-amber-300',
    defaultBadge: 'ОБЪЯВЛЕНИЕ',
  },
  news: {
    wrapper:
      'border-rose-500/30 bg-gradient-to-r from-zinc-950 via-rose-950/35 to-zinc-950',
    glow: 'bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.16),transparent_70%)]',
    badge: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
    dot: 'bg-rose-400',
    timerBox: 'border-rose-400/25 bg-zinc-900/90 text-rose-300',
    cta: 'bg-rose-500 text-white hover:bg-rose-400',
    defaultBadge: 'XAU/USD • HIGH IMPACT',
  },
  live: {
    wrapper:
      'border-emerald-400/30 bg-gradient-to-r from-zinc-950 via-emerald-950/35 to-zinc-950',
    glow: 'bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_70%)]',
    badge: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
    dot: 'bg-emerald-400',
    timerBox: 'border-emerald-400/25 bg-zinc-900/90 text-emerald-300',
    cta: 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300',
    defaultBadge: 'LIVE СЕССИЯ',
  },
}

export default function PromoBanner({ config, onClose }) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeLeft(config?.targetDate),
  )

  useEffect(() => {
    if (!config?.isActive || !config?.targetDate) return

    setTimeLeft(getTimeLeft(config.targetDate))
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(config.targetDate))
    }, 1000)

    return () => clearInterval(timer)
  }, [config?.isActive, config?.targetDate])

  if (!config?.isActive || timeLeft.total <= 0) return null

  const theme = BANNER_THEMES[config.type] || BANNER_THEMES.promo
  const ctaClassName = `rounded-lg px-3 py-1 text-xs font-semibold transition ${theme.cta}`

  return (
    <div
      className={`relative overflow-hidden border-b text-zinc-100 ${theme.wrapper}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 animate-pulse ${theme.glow}`}
      />

      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2.5 pr-10 text-xs sm:text-sm">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${theme.badge}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full animate-ping ${theme.dot}`}
          />
          {config.badge || theme.defaultBadge}
        </span>

        <p className="font-medium text-zinc-200">{config.text}</p>

        {/* Опционально: прогноз и предыдущее значение для новостей (NFP / CPI / FOMC) */}
        {(config.forecast || config.previous) && (
          <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-black/40 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300 md:inline-flex">
            {config.forecast && (
              <span>
                Прогноз:{' '}
                <strong className="text-white">{config.forecast}</strong>
              </span>
            )}
            {config.forecast && config.previous && (
              <span className="text-zinc-600">|</span>
            )}
            {config.previous && (
              <span>
                Пред.:{' '}
                <strong className="text-zinc-400">{config.previous}</strong>
              </span>
            )}
          </div>
        )}

        {/* Таймер обратного отсчёта */}
        <div className="flex items-center gap-1.5 font-mono text-xs font-semibold">
          {timeLeft.days > 0 && (
            <>
              <span className={`rounded border px-2 py-0.5 ${theme.timerBox}`}>
                {pad(timeLeft.days)}д
              </span>
              <span className="text-zinc-500">:</span>
            </>
          )}
          <span className={`rounded border px-2 py-0.5 ${theme.timerBox}`}>
            {pad(timeLeft.hours)}ч
          </span>
          <span className="text-zinc-500">:</span>
          <span className={`rounded border px-2 py-0.5 ${theme.timerBox}`}>
            {pad(timeLeft.minutes)}м
          </span>
          <span className="text-zinc-500">:</span>
          <span className={`rounded border px-2 py-0.5 ${theme.timerBox}`}>
            {pad(timeLeft.seconds)}с
          </span>
        </div>

        {config.ctaText &&
          config.ctaLink &&
          (isExternalUrl(config.ctaLink) ? (
            <a
              href={config.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaClassName}
            >
              {config.ctaText}
            </a>
          ) : (
            <Link
              to={config.ctaLink}
              onClick={() => scrollToHashIfPresent(config.ctaLink)}
              className={ctaClassName}
            >
              {config.ctaText}
            </Link>
          ))}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Скрыть объявление"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}
