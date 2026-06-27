import React, { useState } from 'react'

// Category → emoji + gradient, used when a remote image fails to load.
const CATEGORY_STYLE = {
  electronics: { emoji: '🎧', grad: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
  home: { emoji: '🏠', grad: 'linear-gradient(135deg, #f59e0b, #f97316)' },
  fitness: { emoji: '💪', grad: 'linear-gradient(135deg, #10b981, #14b8a6)' },
  fashion: { emoji: '👗', grad: 'linear-gradient(135deg, #ec4899, #f43f5e)' },
  music: { emoji: '🎵', grad: 'linear-gradient(135deg, #8b5cf6, #6366f1)' },
  art: { emoji: '🎨', grad: 'linear-gradient(135deg, #f43f5e, #f59e0b)' },
  photography: { emoji: '📷', grad: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  gaming: { emoji: '🎮', grad: 'linear-gradient(135deg, #6366f1, #ec4899)' },
  wellness: { emoji: '🧘', grad: 'linear-gradient(135deg, #14b8a6, #10b981)' },
  outdoors: { emoji: '🏔️', grad: 'linear-gradient(135deg, #10b981, #84cc16)' },
  entertainment: { emoji: '🎉', grad: 'linear-gradient(135deg, #f59e0b, #ec4899)' },
}

const DEFAULT = { emoji: '🎁', grad: 'linear-gradient(135deg, #818cf8, #c084fc)' }

function GiftImage({ gift, className, alt }) {
  const [failed, setFailed] = useState(false)
  const style = CATEGORY_STYLE[gift?.category] || DEFAULT

  if (failed || !gift?.image) {
    return (
      <div
        className={`gift-image-fallback ${className || ''}`}
        style={{ background: style.grad }}
        role="img"
        aria-label={alt || gift?.name || 'Gift'}
      >
        <span className="gift-image-fallback-emoji">{style.emoji}</span>
      </div>
    )
  }

  return (
    <img
      src={gift.image}
      alt={alt || gift.name}
      className={className}
      draggable={false}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default GiftImage
