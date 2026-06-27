import React, { useState } from 'react'
import { Trophy, ShoppingBag, RotateCcw, Gift, Sparkles } from 'lucide-react'
import RecipientAvatar from './RecipientAvatar'
import Confetti from './Confetti'
import GiftImage from './GiftImage'
import { getPersonaSummary } from '../utils/recommendationEngine'

function FinalScreen({ favorites, shortlist, profile, onRestart }) {
  const [top3] = useState(() => {
    const allSaved = [...favorites, ...shortlist]
    const unique = allSaved.filter((g, i, arr) => arr.findIndex((t) => t.id === g.id) === i)
    return unique
      .sort((a, b) => {
        const scoreA = a.popularity + (500 - a.price) * 0.1
        const scoreB = b.popularity + (500 - b.price) * 0.1
        return scoreB - scoreA
      })
      .slice(0, 3)
  })

  const summary = profile ? getPersonaSummary(profile) : 'Your top gift picks'

  if (top3.length === 0) {
    return (
      <div className="screen final-screen">
        <RecipientAvatar persona={profile || {}} size="small" />
        <div className="empty-state">
          <Gift style={{ width: 64, height: 64, opacity: 0.5 }} />
          <h2>No favorites yet</h2>
          <p>Heart a few gifts while exploring to see your Top 3</p>
        </div>
        <button type="button" className="restart-btn" onClick={onRestart}>
          <RotateCcw size={20} />
          Start Over
        </button>
      </div>
    )
  }

  return (
    <div className="screen final-screen">
      <Confetti count={100} />
      <div className="final-sparkles">
        <Sparkles size={28} className="sparkle-icon" />
      </div>

      {profile && <RecipientAvatar persona={profile} size="small" />}

      <div className="final-header">
        <Trophy size={48} className="final-trophy" />
        <h1>Top 3 Gift Picks</h1>
        <p className="final-summary">{summary}</p>
      </div>

      <div className="final-gifts">
        {top3.map((gift, index) => (
          <div
            key={gift.id}
            className="final-gift-card slide-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="final-rank">{index + 1}</div>
            <GiftImage gift={gift} className="final-gift-image" />
            <div className="final-gift-info">
              <h3 className="final-gift-name">{gift.name}</h3>
              <div className="final-gift-details">
                <span className="final-gift-price">${gift.price}</span>
                <span className="final-gift-shop">
                  <ShoppingBag size={14} />
                  {gift.shop}
                </span>
              </div>
              <a href={gift.shopUrl} target="_blank" rel="noopener noreferrer" className="final-gift-link">
                View at {gift.shop}
              </a>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="restart-btn" onClick={onRestart}>
        <RotateCcw size={20} />
        Find More Gifts
      </button>
    </div>
  )
}

export default FinalScreen
