import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'О подходе', href: '/#about' },
  { label: 'Курсы', href: '/#courses' },
  { label: 'Команда', href: '/#team' },
  { label: 'Новости', href: '/#news' },
  { label: 'Отзывы', href: '/#reviews' },
  { label: 'FAQ', href: '/#faq' },
]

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

// Новогодняя шапочка Санты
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
          id="santaHatRed"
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
          id="santaHatWhite"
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
        fill="url(#santaHatRed)"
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
        fill="url(#santaHatWhite)"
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

export default function Navbar({ winterMode = true }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        winterMode
          ? 'border-sky-300/20 bg-zinc-950/90'
          : 'border-white/10 bg-zinc-950/90'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Логотип */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="relative flex items-center gap-2.5 text-base font-bold tracking-wider text-white sm:text-lg"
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

        {/* Десктоп-меню */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => scrollToHashIfPresent(link.href)}
              className="text-sm font-medium text-zinc-300 transition hover:text-amber-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Десктоп-кнопка */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/#enroll"
            onClick={() => scrollToHashIfPresent('/#enroll')}
            className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/10 transition hover:bg-amber-300"
          >
            Записаться на курс
          </Link>
        </div>

        {/* Мобильная кнопка меню */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-zinc-900 p-2 text-zinc-300 transition hover:border-amber-400/40 hover:text-white"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-zinc-950 px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => {
                  setMobileMenuOpen(false)
                  scrollToHashIfPresent(link.href)
                }}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-zinc-200 transition hover:bg-white/5 hover:text-amber-400"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-white/10 pt-4">
            <Link
              to="/#enroll"
              onClick={() => {
                setMobileMenuOpen(false)
                scrollToHashIfPresent('/#enroll')
              }}
              className="block w-full rounded-xl bg-amber-400 px-4 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              Записаться на курс
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
