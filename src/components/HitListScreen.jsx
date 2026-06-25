import React, { useState, useMemo, useCallback } from 'react'
import { ArrowLeft, Zap, Star, Sparkles, Shuffle, BookmarkCheck, ChevronRight, X, ShoppingCart } from 'lucide-react'
import { giftDatabase } from '../data/gifts'

function HitListScreen({ hitList, shortlist, profile, onShortlistToggle, onBackToDiscovery, onGoToHitOrMiss, onFinal, favorites }) {
  const [elaborating, setElaborating] = useState(null)

  const relatedGifts = useMemo(() => {
    if (!elaborating || !profile) return []
    return giftDatabase
      .filter(gift => {
        if (gift.id === elaborating.id) return false
        if (gift.price > profile.budget) return false
        if (gift.minAge > profile.age || gift.maxAge < profile.age) return false
        if (gift.category !== elaborating.category) return false
        return true
      })
      .sort((a, b) => {
        let scoreA = 0, scoreB = 0
        const priceRef = elaborating.price
        scoreA += 100 - Math.abs(a.price - priceRef) / priceRef * 50
        scoreB += 100 - Math.abs(b.price - priceRef) / priceRef * 50
        if (a.hobbyMatch.includes(profile.hobby)) scoreA += 30
        if (b.hobbyMatch.includes(profile.hobby)) scoreB += 30
        scoreA += a.popularity * 0.2
        scoreB += b.popularity * 0.2
        return scoreB - scoreA
      })
      .slice(0, 4)
  }, [elaborating, profile])

  const diversifiedGifts = useMemo(() => {
    if (!elaborating || !profile) return []
    return giftDatabase
      .filter(gift => {
        if (gift.id === elaborating.id) return false
        if (gift.price > profile.budget) return false
        if (gift.minAge > profile.age || gift.maxAge < profile.age) return false
        if (gift.category === elaborating.category) return false
        if (hitList.some(h => h.id === gift.id)) return false
        return true
      })
      .sort((a, b) => {
        let scoreA = 0, scoreB = 0
        if (a.hobbyMatch.includes(profile.hobby)) scoreA += 25
        if (b.hobbyMatch.includes(profile.hobby)) scoreB += 25
        if (a.colors.includes(profile.favoriteColor)) scoreA += 20
        if (b.colors.includes(profile.favoriteColor)) scoreB += 20
        scoreA += a.popularity * 0.3
        scoreB += b.popularity * 0.3
        return scoreB - scoreA
      })
      .slice(0, 4)
  }, [elaborating, profile, hitList])

  const isShortlisted = useCallback((giftId) => shortlist.some(g => g.id === giftId), [shortlist])

  const totalHits = hitList.length
  const totalShortlisted = shortlist.length

  if (totalHits === 0) {
    return (
      <div className="screen hitlist-screen">
        <div className="hitlist-empty">
          <Zap size={48} />
          <h2>No Hits Yet</h2>
          <p style={{ color: '#94a3b8', fontSize: 14 }}>Play Hit or Miss to start collecting gift ideas!</p>
          <button className="hitlist-go-btn" onClick={onGoToHitOrMiss}>
            <Zap size={18} />
            Play Hit or Miss
          </button>
          <button className="hitlist-back-btn" onClick={onBackToDiscovery}>
            <ArrowLeft size={16} />
            Back to Discovery
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen hitlist-screen">
      <div className="hitlist-header">
        <button className="hitlist-back-btn" onClick={onBackToDiscovery}>
          <ArrowLeft size={18} />
        </button>
        <div className="hitlist-header-info">
          <h1>Your Hits</h1>
          <p>{totalHits} gift ideas saved</p>
        </div>
        {totalShortlisted > 0 && (
          <div className="hitlist-shortlist-badge">
            <BookmarkCheck size={14} />
            {totalShortlisted}
          </div>
        )}
      </div>

      <div className="hitlist-grid">
        {hitList.map(gift => (
          <div
            key={gift.id}
            className={`hitlist-card ${isShortlisted(gift.id) ? 'shortlisted' : ''}`}
            onClick={() => setElaborating(elaborating?.id === gift.id ? null : gift)}
          >
            <img src={gift.image} alt={gift.name} className="hitlist-card-image" />
            <div className="hitlist-card-body">
              <h4 className="hitlist-card-name">{gift.name}</h4>
              <div className="hitlist-card-meta">
                <span className="hitlist-card-price">${gift.price}</span>
                <span className="hitlist-card-cat">{gift.category}</span>
              </div>
              <div className="hitlist-card-snippet">
                <span className="hitlist-card-shop">{gift.shop}</span>
                <div className="hitlist-card-stars">
                  {isShortlisted(gift.id) && <BookmarkCheck size={14} />}
                  <Star size={12} fill="#f59e0b" color="#f59e0b" />
                  <span>{gift.popularity}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {elaborating && (
        <>
          <div className="hitlist-elab-overlay" onClick={() => setElaborating(null)} />
          <div className="hitlist-elab-panel fade-in">
            <div className="hitlist-elab-handle" />
            <div className="hitlist-elab-header">
              <div className="hitlist-elab-title-row">
                <div className="hitlist-elab-main-info">
                  <img src={elaborating.image} alt={elaborating.name} className="hitlist-elab-thumb" />
                  <div>
                    <h3>{elaborating.name}</h3>
                    <span className="hitlist-elab-price">${elaborating.price} · {elaborating.shop}</span>
                  </div>
                </div>
                <button
                  className={`hitlist-elab-shortlist-btn ${isShortlisted(elaborating.id) ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); onShortlistToggle(elaborating) }}
                >
                  <BookmarkCheck size={16} />
                  {isShortlisted(elaborating.id) ? 'Shortlisted' : 'Shortlist'}
                </button>
              </div>
            </div>

            <div className="hitlist-elab-sections">
              <div className="hitlist-elab-section">
                <h3 className="hitlist-elab-section-title">
                  <Sparkles size={16} />
                  Similar Picks
                </h3>
                <div className="hitlist-elab-gifts">
                  {relatedGifts.length === 0 && (
                    <p className="hitlist-elab-empty">No similar gifts found in this category.</p>
                  )}
                  {relatedGifts.map(g => (
                    <div key={g.id} className="hitlist-elab-gift-card">
                      <img src={g.image} alt={g.name} className="hitlist-elab-gift-img" />
                      <div className="hitlist-elab-gift-info">
                        <h4>{g.name}</h4>
                        <span>${g.price} · {g.shop}</span>
                      </div>
                      <button
                        className={`hitlist-elab-shortlist-btn ${isShortlisted(g.id) ? 'active' : ''}`}
                        onClick={() => onShortlistToggle(g)}
                      >
                        <BookmarkCheck size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hitlist-elab-section">
                <h3 className="hitlist-elab-section-title">
                  <Shuffle size={16} />
                  Try Something Different
                </h3>
                <div className="hitlist-elab-gifts">
                  {diversifiedGifts.length === 0 && (
                    <p className="hitlist-elab-empty">Check back with a broader budget for more variety.</p>
                  )}
                  {diversifiedGifts.map(g => (
                    <div key={g.id} className="hitlist-elab-gift-card">
                      <img src={g.image} alt={g.name} className="hitlist-elab-gift-img" />
                      <div className="hitlist-elab-gift-info">
                        <h4>{g.name}</h4>
                        <span>${g.price} · {g.shop}</span>
                      </div>
                      <button
                        className={`hitlist-elab-shortlist-btn ${isShortlisted(g.id) ? 'active' : ''}`}
                        onClick={() => onShortlistToggle(g)}
                      >
                        <BookmarkCheck size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="hitlist-actions-row">
        <button className="hitlist-replay-btn" onClick={onGoToHitOrMiss}>
          <Zap size={16} />
          Play Again
        </button>
        <button className="hitlist-final-btn" onClick={onFinal}>
          <ChevronRight size={16} />
          View Shortlist
        </button>
      </div>
    </div>
  )
}

export default HitListScreen
