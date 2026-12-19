import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data/coursesData'

const ONLINE_DISCOUNT = 200

function parsePrice(priceStr) {
  const raw = String(priceStr || '').trim()
  const match = raw.match(/^([^\d]*)([\d\s.,]+)(.*)$/)
  if (!match) {
    return {
      prefix: '',
      suffix: '',
      target: 0,
      hasSpaceThousands: raw.includes(' '),
    }
  }
  const [, prefix, numPart, suffix] = match
  const hasSpaceThousands =
    /\s/.test(numPart) || numPart.replace(/[^\d]/g, '').length >= 4
  const cleaned = numPart.replace(/\s+/g, '').replace(',', '.')
  const target = Number(cleaned)
  return {
    prefix,
    suffix,
    target: Number.isFinite(target) ? target : 0,
    hasSpaceThousands,
  }
}

function formatMoneyParts(value, { prefix, suffix, hasSpaceThousands }) {
  const rounded = Math.max(0, Math.round(value))
  const formatted = hasSpaceThousands
    ? rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : String(rounded)
  return `${prefix}${formatted}${suffix}`
}

function getEffectivePrice(course, mode) {
  const parsed = parsePrice(course.price)
  const target =
    mode === 'online'
      ? Math.max(0, parsed.target - ONLINE_DISCOUNT)
      : parsed.target

  return {
    ...parsed,
    target,
    formatted: formatMoneyParts(target, parsed),
  }
}

function getStrikePrice(course, mode, effectivePrice) {
  if (course.oldPrice) {
    const parsedOld = parsePrice(course.oldPrice)
    const oldTarget =
      mode === 'online'
        ? Math.max(0, parsedOld.target - ONLINE_DISCOUNT)
        : parsedOld.target
    return formatMoneyParts(oldTarget, parsedOld)
  }

  if (!effectivePrice.target) return null
  const inflated = Math.round((effectivePrice.target * 1.25) / 10) * 10
  return formatMoneyParts(inflated, effectivePrice)
}

function AnimatedPrice({ priceInfo, duration = 650, className = '' }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const [currentValue, setCurrentValue] = useState(priceInfo.target)
  const prevTargetRef = useRef(priceInfo.target)

  useEffect(() => {
    const el = ref.current
    if (!el || started) return

    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return

    const fromValue = prevTargetRef.current
    const toValue = priceInfo.target
    prevTargetRef.current = toValue

    if (fromValue === toValue) {
      setCurrentValue(toValue)
      return
    }

    let frameId = null
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrentValue(fromValue + (toValue - fromValue) * eased)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setCurrentValue(toValue)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [started, priceInfo.target, duration])

  const displayText = started
    ? formatMoneyParts(currentValue, priceInfo)
    : formatMoneyParts(0, priceInfo)

  return (
    <span ref={ref} className={className}>
      {displayText}
    </span>
  )
}

export default function CoursesSection() {
  const [mode, setMode] = useState('offline') // 'offline' | 'online'

  const formatLabel = mode === 'online' ? 'Онлайн' : 'Оффлайн'
  const formatQuery = encodeURIComponent(formatLabel)

  return (
    <section id="courses" className="border-t border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции + переключатель формата */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Программы обучения
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Выберите формат погружения в рынок золота
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              От первой системной базы до живых торговых сессий с наставниками.
              Нажмите «Подробнее о программе», чтобы изучить модули каждого
              курса.
            </p>
          </div>

          <div className="inline-flex self-start rounded-2xl border border-white/10 bg-zinc-900/90 p-1.5">
            <button
              type="button"
              onClick={() => setMode('offline')}
              className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'offline'
                  ? 'bg-amber-400 text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Оффлайн
            </button>
            <button
              type="button"
              onClick={() => setMode('online')}
              className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === 'online'
                  ? 'bg-amber-400 text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Онлайн
            </button>
          </div>
        </div>

        {/* Сетка карточек курсов */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {COURSES.map((course) => {
            const effectivePrice = getEffectivePrice(course, mode)
            const strikePrice = getStrikePrice(course, mode, effectivePrice)

            return (
              <div
                key={course.slug}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 sm:p-8 ${
                  course.featured
                    ? 'border-amber-400/60 bg-gradient-to-b from-amber-500/10 via-zinc-900 to-zinc-950 shadow-2xl shadow-amber-500/10 hover:border-amber-300/80 hover:shadow-amber-500/20'
                    : 'border-white/10 bg-zinc-900/50 hover:border-amber-400/35 hover:bg-zinc-900/80'
                }`}
              >
                <div>
                  {/* Верхний бейдж и длительность */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        course.featured
                          ? 'bg-amber-400 text-zinc-950'
                          : 'border border-amber-400/30 bg-amber-400/10 text-amber-300'
                      }`}
                    >
                      {course.badge}
                    </span>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums transition group-hover:text-amber-300">
                      {course.duration}
                    </span>
                  </div>

                  {/* Название и краткое описание */}
                  <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {course.shortDesc}
                  </p>

                  {/* Цена с анимацией счёта и зачёркнутой старой суммой */}
                  <div className="mt-6 border-y border-white/10 py-4">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      {strikePrice && (
                        <span className="font-mono text-base font-medium text-zinc-500 line-through decoration-rose-500/80 decoration-2 tabular-nums">
                          {strikePrice}
                        </span>
                      )}
                      <AnimatedPrice
                        priceInfo={effectivePrice}
                        duration={650}
                        className={`font-mono text-3xl font-extrabold tracking-tight tabular-nums transition-transform duration-300 group-hover:scale-[1.03] ${
                          course.featured
                            ? 'bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(251,191,36,0.25)]'
                            : 'text-white group-hover:text-amber-300'
                        }`}
                      />
                      <span className="text-xs text-zinc-500">
                        / полный доступ
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400">
                      Формат: {formatLabel}
                      {mode === 'online' ? ' (скидка $200 от оффлайн)' : ''}
                    </p>
                  </div>

                  {/* Ключевые пункты */}
                  <ul className="mt-6 space-y-3">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-[10px] font-bold text-amber-400">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Кнопки действий */}
                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    to={`/courses/${course.slug}?format=${formatQuery}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                      course.featured
                        ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300'
                        : 'border border-amber-400/40 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-zinc-950'
                    }`}
                  >
                    Подробнее о программе
                    <span aria-hidden="true">→</span>
                  </Link>

                  <Link
                    to={`/?course=${course.slug}&format=${formatQuery}#enroll`}
                    onClick={() => {
                      setTimeout(() => {
                        document
                          .getElementById('enroll')
                          ?.scrollIntoView({ behavior: 'smooth' })
                      }, 0)
                    }}
                    className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 hover:text-white"
                  >
                    Записаться сразу
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
