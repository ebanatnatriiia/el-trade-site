import React, { useEffect, useRef } from 'react'

export default function TradingViewMiniChart({
  symbol = 'OANDA:XAUUSD',
  width = '100%',
  height = 220,
  locale = 'ru',
  dateRange = '1M',
  colorTheme = 'dark',
  isTransparent = true,
  autosize = false,
  largeChartUrl = '',
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.innerHTML = ''

    const widgetBox = document.createElement('div')
    widgetBox.className = 'tradingview-widget-container__widget'
    container.appendChild(widgetBox)

    const script = document.createElement('script')
    script.src =
      'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js'
    script.type = 'text/javascript'
    script.async = true
    script.innerHTML = JSON.stringify({
      symbol,
      width: autosize ? '100%' : width,
      height: autosize ? '100%' : height,
      locale,
      dateRange,
      colorTheme,
      isTransparent,
      autosize,
      largeChartUrl,
    })

    container.appendChild(script)

    return () => {
      container.innerHTML = ''
    }
  }, [
    symbol,
    width,
    height,
    locale,
    dateRange,
    colorTheme,
    isTransparent,
    autosize,
    largeChartUrl,
  ])

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container w-full overflow-hidden rounded-2xl"
    />
  )
}
