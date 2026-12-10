import React from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data/coursesData'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-zinc-950 pt-14 pb-10 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Верхняя сетка футера */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Бренд и описание */}
          <div className="lg:col-span-4">
            <a
              href="/#"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-wider text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/10 text-xs font-extrabold text-amber-400">
                Au
              </span>
              <span>
                EL<span className="text-amber-400">TRADE</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Образовательный проект и сообщество трейдеров, специализирующихся
              на системной торговле золотом (XAU/USD).
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-amber-400/40 hover:text-amber-400"
              >
                Telegram канал
              </a>
              <a
                href="/#enroll"
                className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-zinc-950"
              >
                Записаться на курс
              </a>
            </div>
          </div>

          {/* Навигация */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Навигация
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="/#about" className="transition hover:text-amber-400">
                  О подходе
                </a>
              </li>
              <li>
                <a href="/#courses" className="transition hover:text-amber-400">
                  Программы обучения
                </a>
              </li>
              <li>
                <a href="/#team" className="transition hover:text-amber-400">
                  Команда
                </a>
              </li>
              <li>
                <a href="/#reviews" className="transition hover:text-amber-400">
                  Отзывы учеников
                </a>
              </li>
              <li>
                <a href="/#news" className="transition hover:text-amber-400">
                  Новости и аналитика
                </a>
              </li>
              <li>
                <a href="/#faq" className="transition hover:text-amber-400">
                  Частые вопросы
                </a>
              </li>
            </ul>
          </div>

          {/* Программы обучения (ссылки на отдельные страницы) */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Курсы по XAU/USD
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-white/5 bg-zinc-900/50 px-3.5 py-2.5 transition hover:border-amber-400/30 hover:bg-zinc-900"
                  >
                    <span className="font-medium text-zinc-200 group-hover:text-amber-300">
                      {course.title}
                    </span>
                    <span className="ml-3 shrink-0 font-mono text-xs text-amber-400">
                      {course.duration}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Уведомление о рисках и копирайт */}
        <div className="border-t border-white/10 pt-8">
          <p className="text-[11px] leading-relaxed text-zinc-500">
            Уведомление о рисках: торговля на финансовых рынках (включая
            спот-золото XAU/USD и маржинальные инструменты) сопряжена с высоким
            уровнем риска и может не подходить всем инвесторам. Материалы сайта
            носят исключительно образовательный и информационный характер и не
            являются индивидуальной инвестиционной рекомендацией.
          </p>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row">
            <span>© {currentYear} EL TRADE. Все права защищены.</span>
            <span>Специализация: XAU/USD Trading Education</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
