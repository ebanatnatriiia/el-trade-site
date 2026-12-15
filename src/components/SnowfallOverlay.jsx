import React, { useMemo } from 'react'

const FLAKE_COUNT = 42

export default function SnowfallOverlay({ active }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: FLAKE_COUNT }, (_, idx) => {
        const size = 2 + ((idx * 17) % 4)
        const left = (idx * 23 + ((idx * 7) % 11)) % 100
        const duration = 9 + ((idx * 13) % 10)
        const delay = -((idx * 2.7) % 15)
        const drift = (idx % 2 === 0 ? 1 : -1) * (12 + ((idx * 9) % 24))
        const opacity = 0.25 + ((idx * 19) % 55) / 100

        return {
          id: idx,
          size,
          left,
          duration,
          delay,
          drift,
          opacity,
        }
      }),
    [],
  )

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <style>{`
        @keyframes eltrade-snowfall {
          0% {
            transform: translate3d(0, -12vh, 0);
          }
          50% {
            transform: translate3d(var(--drift, 16px), 48vh, 0);
          }
          100% {
            transform: translate3d(0, 106vh, 0);
          }
        }
      `}</style>

      {flakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            '--drift': `${flake.drift}px`,
            animation: `eltrade-snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
          className="absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.65)] will-change-transform"
        />
      ))}
    </div>
  )
}
