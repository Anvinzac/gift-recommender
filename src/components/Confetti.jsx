import React, { useMemo } from 'react'

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#14b8a6', '#fbbf24']

/**
 * Lightweight DOM-particle confetti burst. Renders once and falls.
 * Pure CSS animation — no canvas, no deps.
 */
function Confetti({ count = 80 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const left = Math.random() * 100
        const drift = (Math.random() - 0.5) * 220
        const rotate = 480 + Math.random() * 720
        const duration = 2.2 + Math.random() * 1.8
        const delay = Math.random() * 0.5
        const size = 7 + Math.random() * 8
        const color = COLORS[i % COLORS.length]
        const round = Math.random() > 0.6
        return { left, drift, rotate, duration, delay, size, color, round, i }
      }),
    [count]
  )

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.i}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 1.4,
            borderRadius: p.round ? '50%' : '2px',
            background: p.color,
            '--cx': `${p.drift}px`,
            '--cr': `${p.rotate}deg`,
            '--cd': `${p.duration}s`,
            '--cdelay': `${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default Confetti
