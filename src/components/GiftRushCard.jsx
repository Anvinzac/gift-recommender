import React from 'react'
import { Heart, X, Zap } from 'lucide-react'
import GiftImage from './GiftImage'
import { COUNTDOWN_MS } from '../hooks/useAnimatedGiftGrid'

function GiftRushCard({
  gift,
  progress,
  phase,
  matchPct,
  isShortlisted,
  frozen,
  onShortlist,
  onPass,
}) {
  if (phase === 'waiting' || (!gift && phase === 'empty')) {
    return <div className="rush-card rush-card-empty waiting" aria-hidden />
  }

  const remaining = Math.max(0, Math.ceil((1 - progress) * COUNTDOWN_MS / 1000))
  const urgency = progress >= 0.85 ? 'critical' : progress >= 0.65 ? 'urgent' : ''
  const ringDeg = Math.min(progress, 1) * 360

  return (
    <article
      className={`rush-card ${phase} ${urgency} ${frozen ? 'frozen' : ''} ${isShortlisted ? 'saved' : ''}`}
    >
      <div className="rush-card-timer" aria-hidden>
        <svg viewBox="0 0 100 100" className="rush-timer-ring">
          <circle className="rush-timer-track" cx="50" cy="50" r="46" />
          <circle
            className="rush-timer-progress"
            cx="50"
            cy="50"
            r="46"
            style={{ strokeDashoffset: 289 - (289 * ringDeg) / 360 }}
          />
        </svg>
        <span className="rush-timer-label">{frozen ? '⏸' : remaining}</span>
      </div>

      <div className="rush-card-image-wrap">
        <GiftImage gift={gift} className="rush-card-image" />
        <span className={`rush-match-badge ${matchPct >= 90 ? 'hot' : ''}`}>
          {matchPct >= 90 && <Zap size={10} />}
          {matchPct}%
        </span>
      </div>

      <div className="rush-card-body">
        <h4 className="rush-card-name">{gift.name}</h4>
        <div className="rush-card-meta">
          <span className="rush-card-price">${gift.price}</span>
          {!frozen && progress > 0.5 && (
            <span className="rush-card-urgency">Grab it!</span>
          )}
        </div>
      </div>

      <div className="rush-card-actions">
        <button
          type="button"
          className={`rush-btn rush-btn-save ${isShortlisted ? 'active' : ''}`}
          onClick={onShortlist}
          aria-label={isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
        >
          <Heart size={18} fill={isShortlisted ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          className="rush-btn rush-btn-pass"
          onClick={onPass}
          aria-label="Pass on gift"
        >
          <X size={18} />
        </button>
      </div>

      {phase === 'exiting' && <div className="rush-card-flash" />}
    </article>
  )
}

export default GiftRushCard
