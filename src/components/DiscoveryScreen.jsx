import React, { useState, useMemo, useCallback } from 'react'
import { Zap } from 'lucide-react'
import { categories } from '../data/gifts'
import RecipientAvatar from './RecipientAvatar'
import ShortlistTray, { SHORTLIST_MAX } from './ShortlistTray'
import AnimatedGiftGrid from './AnimatedGiftGrid'
import ShortlistSwapSheet from './ShortlistSwapSheet'
import { filterGifts, getRecipientDisplayName } from '../utils/recommendationEngine'

const LIKES_NEEDED = 3

function DiscoveryScreen({
  profile,
  tasteVector,
  shortlist,
  calibrationLikes,
  onAddToShortlist,
  onRemoveFromShortlist,
  onSwapShortlist,
  onDislike,
  onFinal,
  onSpeedRound,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [shortlistExpanded, setShortlistExpanded] = useState(false)
  const [swapCandidate, setSwapCandidate] = useState(null)
  const [rotateGiftId, setRotateGiftId] = useState(null)

  const pool = useMemo(
    () => filterGifts(profile, tasteVector, { category: selectedCategory }),
    [profile, tasteVector, selectedCategory]
  )

  const shortlistIds = useMemo(() => new Set(shortlist.map((g) => g.id)), [shortlist])
  const blockedIds = useMemo(() => {
    const ids = new Set(shortlistIds)
    tasteVector.dislikedIds?.forEach((id) => ids.add(id))
    return ids
  }, [shortlistIds, tasteVector.dislikedIds])

  const canSeeTop3 = shortlist.length >= LIKES_NEEDED ||
    (calibrationLikes >= 5 && shortlist.length >= 2)

  const leastPriority = shortlist.length > 0 ? shortlist[shortlist.length - 1] : null

  const handleRequestShortlist = useCallback((gift) => {
    if (shortlistIds.has(gift.id)) {
      onRemoveFromShortlist(gift)
      return 'removed'
    }
    if (shortlist.length >= SHORTLIST_MAX) {
      setSwapCandidate(gift)
      return 'blocked'
    }
    onAddToShortlist(gift)
    return 'added'
  }, [shortlist, shortlistIds, onAddToShortlist, onRemoveFromShortlist])

  const handleSwap = useCallback(() => {
    if (swapCandidate && leastPriority) {
      onSwapShortlist(leastPriority, swapCandidate)
      setRotateGiftId(swapCandidate.id)
      setSwapCandidate(null)
    }
  }, [swapCandidate, leastPriority, onSwapShortlist])

  const recipientLabel = getRecipientDisplayName(profile)

  return (
    <div className="screen discovery-screen explore-screen rush-screen">
      <div className="explore-header">
        <div className="explore-header-avatar">
          <RecipientAvatar persona={profile} size="small" showBadge={false} />
        </div>
        <div className="explore-header-text">
          <h2>Picked for {recipientLabel}</h2>
          <p>{pool.length} gifts in the rush pool</p>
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

      <div className="rush-grid-container">
        <AnimatedGiftGrid
          pool={pool}
          blockedIds={blockedIds}
          shortlistIds={shortlistIds}
          shortlistPaused={shortlistExpanded}
          profile={profile}
          tasteVector={tasteVector}
          onRequestShortlist={handleRequestShortlist}
          onPass={onDislike}
          rotateGiftId={rotateGiftId}
          onRotated={() => setRotateGiftId(null)}
        />
      </div>

      <button type="button" className="speed-round-fab" onClick={onSpeedRound} aria-label="Speed round">
        <Zap size={22} />
        <span>Speed</span>
      </button>

      <ShortlistTray
        shortlist={shortlist}
        onRemove={onRemoveFromShortlist}
        onFinal={onFinal}
        canSeeTop3={canSeeTop3}
        onExpandedChange={setShortlistExpanded}
      />

      {swapCandidate && leastPriority && (
        <ShortlistSwapSheet
          incoming={swapCandidate}
          outgoing={leastPriority}
          onSwap={handleSwap}
          onDismiss={() => setSwapCandidate(null)}
        />
      )}

      {!canSeeTop3 && (
        <div className="explore-progress-hint rush-hint">
          Shortlist {LIKES_NEEDED - shortlist.length} more to unlock Top 3
        </div>
      )}
    </div>
  )
}

export default DiscoveryScreen
