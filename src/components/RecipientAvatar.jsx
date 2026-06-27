import React, { useMemo } from 'react'
import { generateAvatarSvg } from '../utils/personaToAvatar'

const SIZES = { large: 200, small: 48 }

function RecipientAvatar({ persona = {}, size = 'large', pulse = false, showBadge = true }) {
  const px = SIZES[size] || SIZES.large
  const sizeClass = size === 'small' ? 'avatar-small' : 'avatar-large'

  const personaKey = JSON.stringify(persona)
  const svg = useMemo(
    () => generateAvatarSvg(persona, px),
    [personaKey, px]
  )

  return (
    <div className={`recipient-avatar-wrap ${sizeClass} ${pulse ? 'avatar-pulse' : ''}`}>
      <div className="avatar-frame">
        <div
          className="dicebear-avatar"
          style={{ width: px, height: px }}
          dangerouslySetInnerHTML={{ __html: svg }}
          role="img"
          aria-label="Gift recipient avatar"
        />
      </div>
      {showBadge && persona.budgetTier && (
        <div className="avatar-budget-badge">
          {persona.budgetTier === 'low' ? '$' : persona.budgetTier === 'medium' ? '$$' : '$$$'}
        </div>
      )}
    </div>
  )
}

export default RecipientAvatar
