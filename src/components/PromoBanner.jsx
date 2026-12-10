import React, { useEffect, useState } from 'react'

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

  return (
    <div className="relative overflow-hidden border-b border-amber-400/25 bg-gradient-to-r from-zinc-950 via-amber-950/35 to-zinc-950 text-zinc-100">
      {/* Мягкое золотое свечение */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.14),transparent_70%)] animate-pulse" />

      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2.5 pr-10 text-xs sm:text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
          {config.badge || 'ОБЪЯВЛЕНИЕ'}
        </span>

        <p className="font-medium text-zinc-200">{config.text}</p>

        {/* Таймер обратного отсчёта */}
        <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-300">
          <span className="rounded border border-amber-400/25 bg-zinc-900/90 px-2 py-0.5">
            {pad(timeLeft.days)}д
          </span>
          <span>:</span>
          <span className="rounded border border-amber-400/25 bg-zinc-900/90 px-2 py-0.5">
            {pad(timeLeft.hours)}ч
          </span>
          <span>:</span>
          <span className="rounded border border-amber-400/25 bg-zinc-900/90 px-2 py-0.5">
            {pad(timeLeft.minutes)}м
          </span>
          <span>:</span>
          <span className="rounded border border-amber-400/25 bg-zinc-900/90 px-2 py-0.5">
            {pad(timeLeft.seconds)}с
          </span>
        </div>

        {config.ctaText && config.ctaLink && (
          <a
            href={config.ctaLink}
            className="rounded-lg bg-amber-400 px-3 py-1 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300"
          >
            {config.ctaText}
          </a>
        )}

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
