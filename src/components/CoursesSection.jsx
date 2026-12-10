import React from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data/coursesData'

export default function CoursesSection() {
  return (
    <section id="courses" className="border-t border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            Программы обучения
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Выберите формат погружения в рынок золота
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            От первой системной базы до живых торговых сессий с наставниками.
            Нажмите «Подробнее о программе», чтобы изучить модули каждого курса.
          </p>
        </div>

        {/* Сетка карточек курсов */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {COURSES.map((course) => (
            <div
              key={course.slug}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition ${
                course.featured
                  ? 'border-amber-400/60 bg-gradient-to-b from-amber-500/10 via-zinc-900 to-zinc-950 shadow-2xl shadow-amber-500/10'
                  : 'border-white/10 bg-zinc-900/50 hover:border-white/25'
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
                  <span className="font-mono text-xs text-zinc-400">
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

                {/* Цена */}
                <div className="mt-6 border-y border-white/10 py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-white">
                      {course.price}
                    </span>
                    <span className="text-xs text-zinc-500">
                      / полный доступ
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{course.format}</p>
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
                  to={`/courses/${course.slug}`}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    course.featured
                      ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300'
                      : 'border border-amber-400/40 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-zinc-950'
                  }`}
                >
                  Подробнее о программе
                  <span aria-hidden="true">→</span>
                </Link>

                <a
                  href={`/?course=${course.slug}#enroll`}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 hover:text-white"
                >
                  Записаться сразу
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
