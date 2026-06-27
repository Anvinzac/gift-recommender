import React, { useState, useEffect } from 'react'
import { ChevronUp, ChevronDown, X, Trophy, Star } from 'lucide-react'
import GiftImage from './GiftImage'

export const SHORTLIST_MAX = 5

function ShortlistTray({
  shortlist,
  onRemove,
  onFinal,
  canSeeTop3,
  onExpandedChange,
}) {
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    onExpandedChange?.(expanded)
  }, [expanded, onExpandedChange])

  const slots = Array.from({ length: SHORTLIST_MAX }, (_, i) => shortlist[i] || null)
  const filled = shortlist.length
  const isFull = filled >= SHORTLIST_MAX

  return (
    <div className={`shortlist-tray rush-tray ${expanded ? 'expanded' : ''} ${isFull ? 'full' : ''}`}>
      <div className="rush-tray-glow" aria-hidden />

      <button
        type="button"
        className="shortlist-tray-header rush-tray-header"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="rush-slot-row">
          {slots.map((gift, i) => (
            <div
              key={gift?.id || `empty-${i}`}
              className={`rush-slot ${gift ? 'filled' : 'empty'} ${i === SHORTLIST_MAX - 1 && gift ? 'weakest' : ''}`}
            >
              {gift ? (
                <>
                  <GiftImage gift={gift} className="rush-slot-img" alt="" />
                  <span className="rush-slot-rank">{i + 1}</span>
                </>
              ) : (
                <span className="rush-slot-placeholder" />
              )}
            </div>
          ))}
        </div>

        <div className="rush-tray-meta">
          <span className={`shortlist-count ${isFull ? 'full' : ''}`}>
            {filled}/{SHORTLIST_MAX}
          </span>
          <span className="rush-tray-hint">
            {isFull ? 'Full — swap to add' : `${SHORTLIST_MAX - filled} slots left`}
          </span>
        </div>

        {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
      </button>

      {expanded && (
        <div className="shortlist-tray-body rush-tray-body fade-in">
          <p className="rush-tray-priority-note">
            <Star size={14} /> #1 is your top pick · last slot is weakest
          </p>
          <div className="shortlist-tray-list">
            {shortlist.map((gift, index) => (
              <div
                key={gift.id}
                className={`shortlist-tray-item ${index === shortlist.length - 1 ? 'weakest-item' : ''}`}
              >
                <span className="rush-priority-badge">#{index + 1}</span>
                <GiftImage gift={gift} />
                <div className="shortlist-tray-item-info">
                  <span className="shortlist-item-name">{gift.name}</span>
                  <span className="shortlist-item-price">${gift.price}</span>
                </div>
                <button
                  type="button"
                  className="shortlist-remove-btn"
                  onClick={() => onRemove(gift)}
                  aria-label="Remove"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
            {shortlist.length === 0 && (
              <p className="rush-tray-empty">Shortlist gifts before they vanish!</p>
            )}
          </div>
        </div>
      )}

      {canSeeTop3 && (
        <button type="button" className="shortlist-final-btn rush-final-btn" onClick={onFinal}>
          <Trophy size={16} />
          See Top 3 Picks
        </button>
      )}
    </div>
  )
}

export default ShortlistTray
