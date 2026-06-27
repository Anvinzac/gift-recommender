import React, { useEffect, useRef } from 'react'
import { Flame, Pause } from 'lucide-react'
import GiftRushCard from './GiftRushCard'
import { useAnimatedGiftGrid } from '../hooks/useAnimatedGiftGrid'
import { getMatchPercent } from '../utils/recommendationEngine'

function AnimatedGiftGrid({
  pool,
  blockedIds,
  shortlistIds,
  shortlistPaused,
  profile,
  tasteVector,
  onRequestShortlist,
  onPass,
  rotateGiftId,
  onRotated,
}) {
  const {
    slots,
    streak,
    missed,
    shortlistGift,
    passGift,
    frozen,
  } = useAnimatedGiftGrid({ pool, blockedIds, shortlistPaused })

  const rotatedRef = useRef(null)

  useEffect(() => {
    if (!rotateGiftId) {
      rotatedRef.current = null
      return
    }
    if (rotatedRef.current === rotateGiftId) return
    const slot = slots.find((s) => s.gift?.id === rotateGiftId && s.phase === 'active')
    if (slot) {
      rotatedRef.current = rotateGiftId
      shortlistGift(slot.slotId)
      onRotated?.()
    }
  }, [rotateGiftId, slots, shortlistGift, onRotated])

  return (
    <div className={`rush-grid-wrap ${frozen ? 'is-frozen' : ''}`}>
      <div className="rush-energy-bar">
        <div className="rush-energy-left">
          <Flame size={16} className={streak >= 2 ? 'rush-streak-fire' : ''} />
          <span className="rush-energy-label">
            {streak >= 3 ? `${streak} streak!` : 'Gift rush'}
          </span>
        </div>
        <div className="rush-energy-right">
          {frozen ? (
            <span className="rush-pause-pill"><Pause size={12} /> Reviewing picks</span>
          ) : (
            <span className="rush-tick-pill">7s per gift — don&apos;t blink</span>
          )}
          {missed > 0 && <span className="rush-missed">{missed} slipped away</span>}
        </div>
      </div>

      <div className="rush-grid">
        {slots.map((slot) => {
          const isShortlisted = shortlistIds.has(slot.gift?.id)
          const matchPct = slot.gift
            ? getMatchPercent(slot.gift, profile, tasteVector)
            : 0

          return (
            <GiftRushCard
              key={slot.instanceKey}
              gift={slot.gift}
              progress={slot.progress}
              phase={slot.phase}
              matchPct={matchPct}
              isShortlisted={isShortlisted}
              frozen={frozen}
              onShortlist={() => {
                if (!slot.gift) return
                const result = onRequestShortlist(slot.gift)
                if (result === 'added') shortlistGift(slot.slotId)
              }}
              onPass={() => {
                if (!slot.gift) return
                onPass(slot.gift)
                passGift(slot.slotId)
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export default AnimatedGiftGrid
