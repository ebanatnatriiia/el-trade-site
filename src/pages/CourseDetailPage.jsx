import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { COURSES, getCoursePriceInfo } from '../data/coursesData'

function parseFormatFromQuery(raw) {
  const value = String(raw || '')
    .trim()
    .toLowerCase()
  if (value === 'онлайн' || value === 'online') return 'online'
  return 'offline'
}

export default function CourseDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const course = COURSES.find((c) => c.slug === slug)
  const [mode, setMode] = useState(() =>
    parseFormatFromQuery(searchParams.get('format')),
  )

  useEffect(() => {
    if (!course) return

    const prevTitle = document.title
    document.title = `${course.title} — Курс по трейдингу XAU/USD | EL TRADE`

    const descTag = document.querySelector('meta[name="description"]')
    const prevDesc = descTag?.getAttribute('content') || ''
    if (descTag) {
      descTag.setAttribute(
        'content',
        `${course.shortDesc} Длительность: ${course.duration}. Формат: оффлайн в Оше и онлайн.`,
      )
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]')
    const prevCanonical = canonicalTag?.getAttribute('href') || ''
    if (canonicalTag) {
      canonicalTag.setAttribute(
        'href',
        `https://www.eltradeacademy.com/courses/${course.slug}`,
      )
    }

    return () => {
      document.title = prevTitle
      if (descTag && prevDesc) descTag.setAttribute('content', prevDesc)
      if (canonicalTag && prevCanonical) {
        canonicalTag.setAttribute('href', prevCanonical)
      }
    }
  }, [course])

  useEffect(() => {
    setMode(parseFormatFromQuery(searchParams.get('format')))
  }, [searchParams])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  const isOnline = mode === 'online'
  const formatLabel = isOnline ? 'Онлайн' : 'Оффлайн'
  const priceInfo = getCoursePriceInfo(course, isOnline)

  function handleModeChange(nextMode) {
    setMode(nextMode)
    const nextLabel = nextMode === 'online' ? 'Онлайн' : 'Оффлайн'
    setSearchParams({ format: nextLabel }, { replace: true })
  }

  function handleEnrollClick() {
    if (!course) return

    const formatQuery = encodeURIComponent(formatLabel)
    navigate(`/?course=${course.slug}&format=${formatQuery}#enroll`, {
      state: { courseSlug: course.slug, format: formatLabel },
    })

    setTimeout(() => {
      const formEl = document.getElementById('enroll')
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-semibold text-amber-400 uppercase">404</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
          Курс не найден
        </h1>
        <p className="mt-3 text-zinc-400">
          Возможно, ссылка устарела или программа была обновлена.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-300"
        >
          ← Вернуться на главную
        </Link>
      </div>
    )
  }

  return (
    <div className="pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Хлебные крошки / назад */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition hover:text-amber-400"
        >
          <span>←</span>
          <span>Назад ко всем программам</span>
        </Link>

        {/* Основная двухколоночная сетка */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Левая колонка: описание, результаты и модули */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                {course.badge}
              </span>
              <span className="text-xs text-zinc-400">{course.level}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {course.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {course.shortDesc}
            </p>

            {/* Что вы получите в итоге */}
            <div className="mt-10 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8">
              <h2 className="text-lg font-bold text-white sm:text-xl">
                Результаты после прохождения программы
              </h2>
              <ul className="mt-4 space-y-3">
                {course.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-sm text-zinc-300 sm:text-base"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-xs font-bold text-amber-400">
                      ✓
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Программа по модулям */}
            <div className="mt-10">
              <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                Подробная программа курса
              </h2>

              <div className="mt-6 space-y-4">
                {course.modules.map((mod, idx) => (
                  <div
                    key={mod.title}
                    className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 font-mono text-xs font-bold text-amber-400">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {mod.title}
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-sm text-zinc-400"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Правая колонка: липкая карточка с параметрами и записью */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-amber-400/30 bg-zinc-900/90 p-6 shadow-2xl sm:p-7">
              <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
                Условия участия
              </p>

              {/* Переключатель формата */}
              <div className="mt-3 inline-flex rounded-xl border border-white/10 bg-zinc-950/80 p-1">
                <button
                  type="button"
                  onClick={() => handleModeChange('offline')}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    !isOnline
                      ? 'bg-amber-400 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Оффлайн
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('online')}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    isOnline
                      ? 'bg-amber-400 text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Онлайн (−$200)
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                {priceInfo.strikeFormatted && (
                  <span className="font-mono text-base font-medium text-zinc-500 line-through decoration-rose-500/80 decoration-2 tabular-nums">
                    {priceInfo.strikeFormatted}
                  </span>
                )}
                <span className="font-mono text-4xl font-extrabold text-white tabular-nums">
                  {priceInfo.formatted}
                </span>
                <span className="text-xs text-zinc-400">/ полный курс</span>
              </div>

              <p className="mt-1 text-xs text-zinc-400">
                Формат: {formatLabel}
                {isOnline ? ' (скидка $200 от оффлайн)' : ''}
              </p>

              <dl className="mt-6 space-y-3 border-y border-white/10 py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-400">Длительность:</dt>
                  <dd className="font-semibold text-white">
                    {course.duration}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-400">Уровень:</dt>
                  <dd className="font-semibold text-white">{course.level}</dd>
                </div>
                <div className="flex flex-col gap-1 pt-1">
                  <dt className="text-zinc-400">Формат:</dt>
                  <dd className="font-medium text-zinc-200">{course.format}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleEnrollClick}
                className="mt-6 flex w-full cursor-pointer items-center justify-center rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/15 transition hover:bg-amber-300"
              >
                Записаться на этот курс
              </button>

              <p className="mt-3 text-center text-xs text-zinc-500">
                После заявки свяжемся в Telegram или WhatsApp и ответим на
                вопросы
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
