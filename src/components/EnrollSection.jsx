import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { COURSES } from '../data/coursesData'
import { getCoursePriceForFormat } from '../utils/coursePricing'

export default function EnrollSection() {
  const location = useLocation()

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    telegram: '',
    phone: '',
    format: 'Оффлайн',
    courseSlug: COURSES[1]?.slug || COURSES[0]?.slug || '',
    comment: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  // Автоподстановка курса и формата из state роутера или URL (?course=...&format=...)
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const fromQueryCourse = params.get('course')
    const fromQueryFormat = params.get('format')
    const fromStateCourse = location.state?.courseSlug
    const fromStateFormat = location.state?.format

    const targetSlug = fromStateCourse || fromQueryCourse
    const targetFormat = fromStateFormat || fromQueryFormat

    setFormData((prev) => ({
      ...prev,
      ...(targetSlug && COURSES.some((c) => c.slug === targetSlug)
        ? { courseSlug: targetSlug }
        : {}),
      ...(targetFormat === 'Онлайн' || targetFormat === 'Оффлайн'
        ? { format: targetFormat }
        : {}),
    }))
  }, [location.search, location.state])

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const chosenCourse =
    COURSES.find((c) => c.slug === formData.courseSlug) || COURSES[0]
  const chosenPrice = getCoursePriceForFormat(chosenCourse, formData.format)

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorMsg('')

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.telegram.trim() ||
      !formData.phone.trim()
    ) {
      return
    }

    setSubmitting(true)
    try {
      const apiUrl =
        process.env.REACT_APP_API_URL ||
        (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
        'http://localhost:4000'

      const response = await fetch(`${apiUrl}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          totalAmount: chosenPrice.amount,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || 'Не удалось отправить заявку')
      }

      setSubmitted(true)
    } catch (err) {
      setErrorMsg(err.message || 'Ошибка соединения с сервером')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="enroll"
      className="scroll-mt-24 border-t border-white/10 bg-zinc-900/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Левая колонка: пояснения и форматы */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Старт обучения
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Запись на курс по торговле золотом
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Заполните анкету и выберите удобный формат —{' '}
              <span className="font-medium text-zinc-200">оффлайн</span> в
              учебном классе или{' '}
              <span className="font-medium text-zinc-200">онлайн</span> с живыми
              разборами. Куратор свяжется с вами в Telegram или по телефону.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-4">
                <div className="font-mono text-xs font-bold text-amber-400">
                  ОФФЛАЙН ФОРМАТ
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  Живая работа в группе с наставником
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Разбор графиков XAU/USD вживую, совместная торговля на сессиях
                  и моментальная обратная связь.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-4">
                <div className="font-mono text-xs font-bold text-amber-400">
                  ОНЛАЙН ФОРМАТ
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  Обучение из любой точки мира
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Доступ к записи всех уроков, онлайн-брифинги перед открытием
                  сессий и проверка сделок в чате.
                </p>
              </div>
            </div>
          </div>

          {/* Правая колонка: форма записи */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-6 shadow-2xl sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-xl font-bold text-emerald-400">
                    ✓
                  </div>
                  <h3 className="mt-4 text-2xl font-extrabold text-white">
                    Заявка принята!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
                    Спасибо,{' '}
                    <span className="font-semibold text-white">
                      {formData.firstName} {formData.lastName}
                    </span>
                    ! Мы получили заявку на курс{' '}
                    <span className="font-semibold text-amber-400">
                      {chosenCourse?.title || 'обучение'}
                    </span>{' '}
                    ({formData.format} формат,{' '}
                    <span className="font-mono font-semibold text-white">
                      {chosenPrice.formatted}
                    </span>
                    ). Свяжемся с вами в Telegram (
                    <span className="font-mono text-zinc-200">
                      {formData.telegram}
                    </span>
                    ) или по номеру{' '}
                    <span className="font-mono text-zinc-200">
                      {formData.phone}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setErrorMsg('')
                      setFormData((prev) => ({ ...prev, comment: '' }))
                    }}
                    className="mt-6 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:bg-white/10"
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Имя и Фамилия */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enroll-firstName"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Имя *
                      </label>
                      <input
                        id="enroll-firstName"
                        name="firstName"
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Имя"
                        className="mt-1.5 w-full rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enroll-lastName"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Фамилия *
                      </label>
                      <input
                        id="enroll-lastName"
                        name="lastName"
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Фамилия"
                        className="mt-1.5 w-full rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-400"
                      />
                    </div>
                  </div>

                  {/* Телеграм и Номер телефона */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enroll-telegram"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Телеграм *
                      </label>
                      <input
                        id="enroll-telegram"
                        name="telegram"
                        type="text"
                        required
                        value={formData.telegram}
                        onChange={handleChange}
                        placeholder="@username"
                        className="mt-1.5 w-full rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enroll-phone"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Номер телефона *
                      </label>
                      <input
                        id="enroll-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+996 (___) __-__-__"
                        className="mt-1.5 w-full rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-400"
                      />
                    </div>
                  </div>

                  {/* Выбор курса */}
                  <div>
                    <label
                      htmlFor="enroll-course"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Программа обучения
                    </label>
                    <select
                      id="enroll-course"
                      name="courseSlug"
                      value={formData.courseSlug}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-3.5 text-sm text-white outline-none transition focus:border-amber-400"
                    >
                      {COURSES.map((course) => {
                        const p = getCoursePriceForFormat(
                          course,
                          formData.format,
                        )
                        return (
                          <option key={course.slug} value={course.slug}>
                            {course.title} ({p.formatted})
                          </option>
                        )
                      })}
                    </select>
                  </div>

                  {/* Радио-кнопки формата: Оффлайн / Онлайн */}
                  <div>
                    <span className="block text-xs font-semibold text-zinc-300">
                      Формат обучения *
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-3 sm:gap-4">
                      {['Оффлайн', 'Онлайн'].map((option) => {
                        const isSelected = formData.format === option
                        return (
                          <label
                            key={option}
                            className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition ${
                              isSelected
                                ? 'border-amber-400/70 bg-zinc-900 text-white'
                                : 'border-white/10 bg-zinc-900/60 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                            }`}
                          >
                            <input
                              type="radio"
                              name="format"
                              value={option}
                              checked={isSelected}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                                isSelected
                                  ? 'border-amber-400 bg-amber-400/20'
                                  : 'border-white/30 bg-white'
                              }`}
                            >
                              {isSelected && (
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                              )}
                            </span>
                            <span>{option}</span>
                          </label>
                        )
                      })}
                    </div>
                  </div>

                  {/* Комментарий */}
                  <div>
                    <label
                      htmlFor="enroll-comment"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Комментарий или вопрос (необязательно)
                    </label>
                    <textarea
                      id="enroll-comment"
                      name="comment"
                      rows={3}
                      value={formData.comment}
                      onChange={handleChange}
                      placeholder="Удобное время для связи или вопросы по обучению..."
                      className="mt-1.5 w-full rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-amber-400"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-center text-xs font-medium text-rose-400">
                      {errorMsg}
                    </p>
                  )}

                  {/* Кнопка отправки */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 w-full cursor-pointer rounded-2xl bg-amber-400 px-6 py-4 text-base font-bold text-zinc-950 shadow-[0_0_30px_rgba(251,191,36,0.3)] transition hover:bg-amber-300 hover:shadow-[0_0_36px_rgba(251,191,36,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Отправляем...' : 'Записаться'}
                  </button>

                  <p className="text-center text-xs text-zinc-500">
                    Нажимая кнопку «Записаться», вы соглашаетесь на обработку
                    контактных данных для обратной связи.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
