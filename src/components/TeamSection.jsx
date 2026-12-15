import React from 'react'

const TEAM = [
  {
    name: 'Азимов Билол',
    tag: 'Основатель проекта',
    role: 'Ведущий трейдер • Архитектор стратегии XAU/USD',
    experience: '7 лет в рынке',
    initials: 'АБ',
    featured: true,
    specialty: 'Сессионная ликвидность (London / NY) и внутридневные импульсы',
    bio: 'Специализируется исключительно на золоте с 2019 года. Автор торговой системы EL TRADE и куратор старших потоков.',
    metrics: 'Средний R:R 1:3.6',
  },
  {
    name: 'Умурзаков Оятилла',
    tag: 'Сооснователь проекта',
    role: 'Старший аналитик • Макроэкономика и DXY',
    experience: '6 лет в рынке',
    initials: 'УО',
    featured: false,
    specialty: 'Фундаментальный фон, ставки ФРС, инфляция и новостной трейдинг',
    bio: 'Отвечает за утренние макро-брифинги, корреляцию XAU/USD с индексом доллара и безопасную работу во время выхода CPI и NFP.',
    metrics: 'Утренние брифинги 5/7',
  },
  {
    name: 'Алишеров Закариё',
    tag: 'Сооснователь проекта',
    role: 'Риск-менеджер • Куратор практики и разборов',
    experience: '5 лет в рынке',
    initials: 'АЗ',
    featured: false,
    specialty:
      'Управление капиталом, психология и подготовка к проп-челленджам',
    bio: 'Проверяет торговые дневники студентов, помогает выстроить жёсткую дисциплину и вывести статистику сделок в стабильный плюс.',
    metrics: '800+ разобранных дневников',
  },
]

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-amber-400/20 bg-gradient-to-b from-zinc-950 via-[#11100d] to-zinc-950 py-20 sm:py-28"
    >
      {/* Фоновое золотое свечение и сетка */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[440px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold tracking-widest text-amber-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Основатели EL TRADE
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Люди, стоящие за{' '}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                системой и результатом
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Каждый из основателей ежедневно торгует по единой методологии на
            золоте и лично ведёт разборы сделок студентов.
          </p>
        </div>

        {/* Карточки основателей */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, idx) => (
            <div
              key={member.name}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1.5 sm:p-8 ${
                member.featured
                  ? 'border-amber-400/60 bg-gradient-to-b from-amber-500/15 via-zinc-900/95 to-zinc-950 shadow-2xl shadow-amber-500/15 hover:border-amber-300'
                  : 'border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 shadow-xl hover:border-amber-400/45'
              }`}
            >
              {/* Верхний золотой блик */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                  member.featured ? 'via-amber-300' : 'via-amber-400/50'
                } to-transparent`}
              />

              <div>
                {/* Статус основателя + опыт */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${
                      member.featured
                        ? 'bg-amber-400 text-zinc-950 shadow-md shadow-amber-500/20'
                        : 'border border-amber-400/30 bg-amber-400/10 text-amber-300'
                    }`}
                  >
                    {member.tag}
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs font-medium text-zinc-300">
                    {member.experience}
                  </span>
                </div>

                {/* Аватар-монограмма и имя */}
                <div className="mt-6 flex items-center gap-4">
                  <div
                    className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-mono text-xl font-extrabold tracking-tight transition duration-300 group-hover:scale-105 ${
                      member.featured
                        ? 'border-amber-300/60 bg-gradient-to-br from-amber-300/30 via-amber-500/15 to-zinc-950 text-amber-200 shadow-lg shadow-amber-500/20'
                        : 'border-amber-400/30 bg-gradient-to-br from-amber-400/20 to-zinc-950 text-amber-300'
                    }`}
                  >
                    {member.initials}
                    <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-md border border-white/10 bg-zinc-900 font-mono text-[10px] font-bold text-zinc-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold leading-snug text-amber-400">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Описание */}
                <p className="mt-5 text-sm leading-relaxed text-zinc-300/90">
                  {member.bio}
                </p>
              </div>

              {/* Нижний блок: специализация и ключевая метрика */}
              <div className="mt-7 space-y-3 border-t border-white/10 pt-5">
                <div className="rounded-xl border border-white/5 bg-black/40 p-3.5">
                  <div className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
                    Фокус в торговле
                  </div>
                  <div className="mt-1 text-xs font-medium leading-relaxed text-zinc-200">
                    {member.specialty}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2.5">
                  <span className="text-[11px] font-medium text-amber-200/80">
                    Ключевой показатель
                  </span>
                  <span className="font-mono text-xs font-bold text-amber-300">
                    {member.metrics}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
