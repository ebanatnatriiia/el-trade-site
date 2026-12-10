import React from 'react'

const TEAM = [
  {
    name: 'Эльдар Алиев',
    role: 'Основатель проекта • Ведущий трейдер XAU/USD',
    experience: '7 лет в рынке',
    initials: 'ЭА',
    specialty: 'Сессионная ликвидность (London / NY) и внутридневные импульсы',
    bio: 'Специализируется исключительно на золоте с 2019 года. Автор торгового алгоритма EL TRADE и куратор старших потоков.',
    metrics: 'Средний R:R 1:3.6',
  },
  {
    name: 'Тимур Касымов',
    role: 'Старший аналитик • Макроэкономика и DXY',
    experience: '6 лет в рынке',
    initials: 'ТК',
    specialty: 'Фундаментальный фон, ставки ФРС, инфляция и новостной трейдинг',
    bio: 'Отвечает за утренние макро-брифинги, корреляцию XAU/USD с индексом доллара и безопасную работу во время выхода CPI и NFP.',
    metrics: 'Утренние брифинги 5/7',
  },
  {
    name: 'Алина Белова',
    role: 'Риск-менеджер и куратор практики',
    experience: '5 лет в рынке',
    initials: 'АБ',
    specialty:
      'Управление капиталом, психология и подготовка к проп-челленджам',
    bio: 'Проверяет торговые дневники студентов, помогает выстроить жёсткую дисциплину и вывести статистику сделок в стабильный плюс.',
    metrics: '800+ разобранных дневников',
  },
]

export default function TeamSection() {
  return (
    <section id="team" className="border-t border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Наставники и аналитики
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Команда практикующих трейдеров
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Каждый куратор торгует по единой методологии на золоте и лично
            разбирает сделки студентов.
          </p>
        </div>

        {/* Адаптивная сетка: 1 колонка на мобилке, 3 на десктопе */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition hover:border-amber-400/40 hover:bg-zinc-900/90 sm:p-7"
            >
              <div>
                {/* Шапка карточки: аватар + опыт */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/20 to-zinc-950 font-mono text-lg font-extrabold text-amber-300">
                    {member.initials}
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                    {member.experience}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-amber-400">
                  {member.role}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {member.bio}
                </p>
              </div>

              {/* Специализация внизу карточки */}
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                  Фокус в торговле
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-200">
                  {member.specialty}
                </div>
                <div className="mt-3 inline-block rounded bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-amber-300">
                  {member.metrics}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
