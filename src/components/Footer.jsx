import React from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data/coursesData'

function scrollToHashIfPresent(url = '') {
  const hashIndex = url.indexOf('#')
  if (hashIndex === -1) return

  const id = url.slice(hashIndex + 1)
  if (!id) return

  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }, 0)
}

function SantaHat({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="footerSantaHatRed"
          x1="20"
          y1="5"
          x2="55"
          y2="43"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ff7777" />
          <stop offset="0.5" stopColor="#e52535" />
          <stop offset="1" stopColor="#a90e22" />
        </linearGradient>

        <linearGradient
          id="footerSantaHatWhite"
          x1="15"
          y1="35"
          x2="55"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#dedee3" />
        </linearGradient>
      </defs>

      {/* Красная часть */}
      <path
        d="
          M9 37
          C11 20 20 8 33 7
          C45 5 55 15 62 29
          C64 33 67 34 70 32
          C67 39 60 39 54 33
          C47 25 40 20 32 22
          C23 24 21 32 20 38
          Z
        "
        fill="url(#footerSantaHatRed)"
      />

      {/* Блик на ткани */}
      <path
        d="M18 29C22 17 31 11 41 13"
        stroke="#ffb1b1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />

      {/* Нижняя меховая часть */}
      <path
        d="
          M8 35
          C19 32 37 32 54 35
          C61 36 67 37 68 41
          C68 45 61 47 55 46
          C38 44 21 46 10 44
          C3 43 3 38 8 35
          Z
        "
        fill="url(#footerSantaHatWhite)"
      />

      {/* Мягкий мех */}
      <circle cx="10" cy="38" r="4.5" fill="#fff" />
      <circle cx="22" cy="38" r="4.5" fill="#fff" />
      <circle cx="35" cy="38" r="4.5" fill="#fff" />
      <circle cx="48" cy="38" r="4.5" fill="#fff" />
      <circle cx="61" cy="40" r="4" fill="#f5f5f5" />

      {/* Помпон */}
      <circle cx="70" cy="32" r="6.5" fill="#fff" />
      <circle cx="67" cy="29" r="2.5" fill="#fff" />
    </svg>
  )
}

export default function Footer({ winterMode = true }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className={`border-t bg-zinc-950 pt-14 pb-10 text-zinc-400 transition-colors ${
        winterMode ? 'border-sky-300/20' : 'border-white/10'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Верхняя сетка футера */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Бренд и описание */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="relative inline-flex items-center gap-2.5 text-lg font-bold tracking-wider text-white"
            >
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/10 text-xs font-extrabold text-amber-400">
                {winterMode && (
                  <SantaHat
                    className="
                      pointer-events-none
                      absolute
                      -top-3
                      -left-1
                      z-20
                      h-7
                      w-10
                      -rotate-6
                      drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]
                    "
                  />
                )}
                Au
              </span>
              <span>
                EL<span className="text-amber-400">TRADE</span>
              </span>
            </Link>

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
              <Link
                to="/#enroll"
                onClick={() => scrollToHashIfPresent('/#enroll')}
                className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-400 hover:text-zinc-950"
              >
                Записаться на курс
              </Link>
            </div>
          </div>

          {/* Навигация */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-white uppercase">
              Навигация
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/#about"
                  onClick={() => scrollToHashIfPresent('/#about')}
                  className="transition hover:text-amber-400"
                >
                  О подходе
                </Link>
              </li>
              <li>
                <Link
                  to="/#courses"
                  onClick={() => scrollToHashIfPresent('/#courses')}
                  className="transition hover:text-amber-400"
                >
                  Программы обучения
                </Link>
              </li>
              <li>
                <Link
                  to="/#team"
                  onClick={() => scrollToHashIfPresent('/#team')}
                  className="transition hover:text-amber-400"
                >
                  Команда
                </Link>
              </li>
              <li>
                <Link
                  to="/#reviews"
                  onClick={() => scrollToHashIfPresent('/#reviews')}
                  className="transition hover:text-amber-400"
                >
                  Отзывы учеников
                </Link>
              </li>
              <li>
                <Link
                  to="/#news"
                  onClick={() => scrollToHashIfPresent('/#news')}
                  className="transition hover:text-amber-400"
                >
                  Новости и аналитика
                </Link>
              </li>
              <li>
                <Link
                  to="/#faq"
                  onClick={() => scrollToHashIfPresent('/#faq')}
                  className="transition hover:text-amber-400"
                >
                  Частые вопросы
                </Link>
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
