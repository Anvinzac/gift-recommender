import React, { useState, useMemo, useCallback } from 'react'
import { Heart, X, Zap, ChevronDown, ChevronUp } from 'lucide-react'
import { categories } from '../data/gifts'
import RecipientAvatar from './RecipientAvatar'
import ShortlistTray from './ShortlistTray'
import {
  filterGifts,
  getMatchPercent,
  getMatchReason,
  getRelatedGifts,
  getRecipientDisplayName,
} from '../utils/recommendationEngine'

const LIKES_NEEDED = 3

function DiscoveryScreen({
  profile,
  tasteVector,
  favorites,
  calibrationLikes,
  onFavoriteToggle,
  onDislike,
  onFinal,
  onSpeedRound,
  onRemoveFromShortlist,
  shortlist,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedReason, setExpandedReason] = useState(null)
  const [curiosityGift, setCuriosityGift] = useState(null)

  const filteredGifts = useMemo(
    () => filterGifts(profile, tasteVector, { category: selectedCategory }),
    [profile, tasteVector, selectedCategory]
  )

  const curiosityRow = useMemo(() => {
    if (!curiosityGift) return []
    const excludeIds = favorites.map((g) => g.id)
    return getRelatedGifts(curiosityGift, profile, tasteVector, excludeIds, 4)
  }, [curiosityGift, profile, tasteVector, favorites])

  const totalLikes = favorites.length + (shortlist?.length || 0)
  const canSeeTop3 = totalLikes >= LIKES_NEEDED ||
    (calibrationLikes >= 5 && favorites.length >= 2)

  const handleFavorite = useCallback((gift) => {
    const wasFavorite = favorites.some((g) => g.id === gift.id)
    onFavoriteToggle(gift)
    if (!wasFavorite) {
      setCuriosityGift(gift)
    }
  }, [favorites, onFavoriteToggle])

  const isFavorite = (giftId) => favorites.some((g) => g.id === giftId)

  const recipientLabel = getRecipientDisplayName(profile)

  return (
    <div className="screen discovery-screen explore-screen">
      <div className="explore-header">
        <RecipientAvatar persona={profile} size="small" />
        <div className="explore-header-text">
          <h2>Picked for {recipientLabel}</h2>
          <p>{filteredGifts.length} gifts match their vibe</p>
        </div>
      </div>

      <div className="category-bar">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`category-chip ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {curiosityRow.length > 0 && (
        <div className="curiosity-row fade-in">
          <h3 className="curiosity-title">Because you liked {curiosityGift?.name}</h3>
          <div className="curiosity-scroll">
            {curiosityRow.map((gift) => (
              <div key={gift.id} className="curiosity-card">
                <img src={gift.image} alt={gift.name} />
                <span className="curiosity-name">{gift.name}</span>
                <span className="curiosity-price">${gift.price}</span>
                <button
                  type="button"
                  className={`curiosity-heart ${isFavorite(gift.id) ? 'active' : ''}`}
                  onClick={() => handleFavorite(gift)}
                >
                  <Heart size={14} fill={isFavorite(gift.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="gift-grid explore-grid">
        {filteredGifts.map((gift, index) => {
          const matchPct = getMatchPercent(gift, profile, tasteVector)
          const reason = getMatchReason(gift, profile)
          const isHero = index === 0

          return (
            <div
              key={gift.id}
              className={`gift-card explore-card ${isHero ? 'hero-card' : ''} fade-in`}
              style={{ animationDelay: `${(index % 6) * 0.05}s` }}
            >
              <div className="gift-image-wrap">
                <img src={gift.image} alt={gift.name} className="gift-image" />
                <span className="match-badge">{matchPct}% match</span>
              </div>
              <div className="gift-content">
                <h4 className="gift-name">{gift.name}</h4>
                <div className="gift-meta">
                  <span className="gift-price">${gift.price}</span>
                  <span className="gift-popularity">{gift.popularity}% popular</span>
                </div>
                <button
                  type="button"
                  className="why-gift-btn"
                  onClick={() => setExpandedReason(expandedReason === gift.id ? null : gift.id)}
                >
                  Why this gift?
                  {expandedReason === gift.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {expandedReason === gift.id && (
                  <p className="why-gift-text fade-in">{reason}</p>
                )}
                <div className="gift-actions">
                  <button
                    type="button"
                    className={`gift-action-btn btn-bookmark ${isFavorite(gift.id) ? 'active' : ''}`}
                    onClick={() => handleFavorite(gift)}
                  >
                    <Heart size={16} fill={isFavorite(gift.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    type="button"
                    className="gift-action-btn btn-dislike"
                    onClick={() => onDislike(gift)}
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <button type="button" className="speed-round-fab" onClick={onSpeedRound} aria-label="Speed round">
        <Zap size={22} />
        <span>Speed</span>
      </button>

      <ShortlistTray
        favorites={favorites}
        shortlist={shortlist}
        onRemove={onRemoveFromShortlist}
        onFinal={onFinal}
        canSeeTop3={canSeeTop3}
      />

      {!canSeeTop3 && (
        <div className="explore-progress-hint">
          Save {LIKES_NEEDED - totalLikes} more to unlock Top 3 picks
        </div>
      )}
    </div>
  )
}

export default DiscoveryScreen
