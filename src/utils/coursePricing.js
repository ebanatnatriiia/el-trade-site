export const ONLINE_DISCOUNT = 200

export function parseCoursePrice(priceStr) {
  const raw = String(priceStr || '').trim()
  const match = raw.match(/^([^\d]*)([\d\s.,]+)(.*)$/)
  if (!match) {
    return {
      prefix: '',
      suffix: '',
      amount: 0,
      hasSpaceThousands: raw.includes(' '),
    }
  }
  const [, prefix, numPart, suffix] = match
  const hasSpaceThousands =
    /\s/.test(numPart) || numPart.replace(/[^\d]/g, '').length >= 4
  const cleaned = numPart.replace(/\s+/g, '').replace(',', '.')
  const amount = Number(cleaned)

  return {
    prefix,
    suffix,
    amount: Number.isFinite(amount) ? amount : 0,
    hasSpaceThousands,
  }
}

export function formatCourseMoney(amount, parts) {
  const rounded = Math.max(0, Math.round(Number(amount) || 0))
  const formatted = parts?.hasSpaceThousands
    ? rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
    : String(rounded)
  return `${parts?.prefix || '$'}${formatted}${parts?.suffix || ''}`
}

export function getCoursePriceForFormat(course, format = 'Оффлайн') {
  const isOnline = format === 'Онлайн'
  const baseParts = parseCoursePrice(course?.price)

  if (isOnline && typeof course?.onlinePrice === 'number') {
    const amount = Math.max(0, course.onlinePrice)
    return {
      amount,
      formatted: formatCourseMoney(amount, baseParts),
      parts: baseParts,
    }
  }

  const amount = isOnline
    ? Math.max(0, baseParts.amount - ONLINE_DISCOUNT)
    : baseParts.amount

  return {
    amount,
    formatted: formatCourseMoney(amount, baseParts),
    parts: baseParts,
  }
}
