import React, { useState } from 'react'

const NAV_LINKS = [
  { label: 'О подходе', href: '#about' },
  { label: 'Курсы', href: '#courses' },
  { label: 'Команда', href: '#team' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Новости', href: '#news' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Логотип */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-base font-bold tracking-wider text-white sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/10 text-xs font-extrabold text-amber-400">
            Au
          </span>
          <span>
            EL<span className="text-amber-400">TRADE</span>
          </span>
        </a>

        {/* Десктоп-меню (показывается с экранов 1024px+) */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Кнопка действия на десктопе */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#enroll"
            className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/10 transition hover:bg-amber-300"
          >
            Записаться на курс
          </a>
        </div>

        {/* Кнопка бургер-меню (для телефонов и планшетов) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Открыть меню"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-zinc-900 p-2 text-zinc-300 transition hover:border-amber-400/40 hover:text-white lg:hidden"
        >
          {mobileMenuOpen ? (
            /* Иконка крестика */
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
            /* Иконка бургера */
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

      {/* Выпадающее мобильное меню */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-zinc-950 px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-zinc-200 transition hover:bg-white/5 hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href="#enroll"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full rounded-xl bg-amber-400 px-4 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              Записаться на курс
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
