import React from 'react'
import { Link } from 'react-router-dom'
import { COURSES } from '../data/coursesData'

const CONTACTS = {
  telegramUrl: 'https://t.me/eltradesignals', // Замени на актуальную ссылку канала/менеджера
  instagramUrl: 'https://www.instagram.com/eltrade.academy/', // Замени на актуальный Instagram
  phoneDisplay: '+996 (771) 00-70-00', // Замени на свой номер
  phoneHref: 'tel:+996771007000', // Номер в формате +... без пробелов и скобок
  addressDisplay:
    'г. Ош, БЦ JAMBY, ул. С. Супаналиева, 306Б (4 этаж, 403 офис)',
  twoGisUrl: 'https://2gis.kg/osh/firm/70000001112301047',
  twoGisEmbedUrl:
    'https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A40.5256%2C%22lon%22%3A72.8015%2C%22zoom%22%3A17%7D%2C%22opt%22%3A%7B%22city%22%3A%22osh%22%7D%2C%22org%22%3A%2270000001112301047%22%7D',
}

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

      <path
        d="M18 29C22 17 31 11 41 13"
        stroke="#ffb1b1"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".8"
      />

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

      <circle cx="10" cy="38" r="4.5" fill="#fff" />
      <circle cx="22" cy="38" r="4.5" fill="#fff" />
      <circle cx="35" cy="38" r="4.5" fill="#fff" />
      <circle cx="48" cy="38" r="4.5" fill="#fff" />
      <circle cx="61" cy="40" r="4" fill="#f5f5f5" />

      <circle cx="70" cy="32" r="6.5" fill="#fff" />
      <circle cx="67" cy="29" r="2.5" fill="#fff" />
    </svg>
  )
}

function TelegramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M21.9 4.6c.3-1.2-.8-2.2-2-1.7L2.6 9.7c-1.2.5-1.2 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.3 2.4.6l2.5-2.3 4.8 3.5c.9.7 2.2.2 2.4-.9l3-15.3ZM8.9 13.1l9.2-5.8c.2-.1.4.2.2.3l-7.5 6.9-.3 3.2-1.6-4.6Z" />
    </svg>
  )
}

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function PhoneIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function MapPinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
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
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Бренд, соцсети и контакты */}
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

            {/* Привлекательные кнопки соцсетей */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={CONTACTS.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-gradient-to-r from-sky-500/20 to-sky-400/10 px-4 py-2.5 text-xs font-bold text-sky-200 shadow-lg shadow-sky-500/10 transition hover:-translate-y-0.5 hover:border-sky-300/60 hover:from-sky-500/30 hover:to-sky-400/20 hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/20 text-sky-300 transition group-hover:bg-sky-400 group-hover:text-zinc-950">
                  <TelegramIcon className="h-3.5 w-3.5" />
                </span>
                <span>Telegram канал</span>
              </a>

              <a
                href={CONTACTS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-pink-400/30 bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-amber-400/10 px-4 py-2.5 text-xs font-bold text-zinc-200 transition hover:-translate-y-0.5 hover:border-pink-400/55 hover:from-pink-500/25 hover:to-amber-400/20 hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-pink-500/20 text-pink-300 transition group-hover:bg-gradient-to-tr group-hover:from-amber-400 group-hover:via-pink-500 group-hover:to-purple-500 group-hover:text-white">
                  <InstagramIcon className="h-3.5 w-3.5" />
                </span>
                <span>Instagram</span>
              </a>
            </div>

            {/* Номер телефона для связи */}
            <a
              href={CONTACTS.phoneHref}
              className="group mt-3 flex w-full max-w-sm items-center gap-3 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2.5 transition hover:border-amber-400/40 hover:bg-zinc-900"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-400 transition group-hover:bg-amber-400 group-hover:text-zinc-950">
                <PhoneIcon className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Телефон для связи
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-zinc-200 transition group-hover:text-amber-300">
                  {CONTACTS.phoneDisplay}
                </div>
              </div>
            </a>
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
                  to="/#news"
                  onClick={() => scrollToHashIfPresent('/#news')}
                  className="transition hover:text-amber-400"
                >
                  Новости и аналитика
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
                  to="/#faq"
                  onClick={() => scrollToHashIfPresent('/#faq')}
                  className="transition hover:text-amber-400"
                >
                  Частые вопросы
                </Link>
              </li>
            </ul>
          </div>

          {/* Программы обучения */}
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

        {/* Блок с интерактивной картой 2ГИС */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                <MapPinIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                  Наш офис на карте
                </div>
                <div className="mt-0.5 truncate text-sm font-bold text-zinc-200">
                  {CONTACTS.addressDisplay}
                </div>
              </div>
            </div>

            <a
              href={CONTACTS.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-2 text-xs font-extrabold text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-400 hover:text-zinc-950"
            >
              <span>Открыть в 2ГИС</span>
              <span>↗</span>
            </a>
          </div>

          <div className="relative h-80 w-full bg-zinc-900 sm:h-96">
            <iframe
              title="Карта офиса EL TRADE в 2ГИС"
              src={CONTACTS.twoGisEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 brightness-90 contrast-105 transition duration-300 hover:brightness-100"
            />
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
