import React, { useState, useMemo, useCallback } from 'react'
import { Heart, X, Sparkles } from 'lucide-react'
import { getCalibrationDeck } from '../utils/recommendationEngine'

function CalibrationSwipe({ profile, tasteVector, onComplete, onUpdateTaste }) {
  const deck = useMemo(
    () => getCalibrationDeck(profile, tasteVector, 5),
    [profile, tasteVector]
  )
  const [index, setIndex] = useState(0)
  const [swipeDir, setSwipeDir] = useState(null)
  const [animating, setAnimating] = useState(false)
  const [finishing, setFinishing] = useState(false)

  const current = deck[index]
  const progress = ((index) / deck.length) * 100

  const handleChoice = useCallback((action) => {
    if (animating || !current) return
    setAnimating(true)
    setSwipeDir(action === 'love' ? 'right' : 'left')
    onUpdateTaste(current, action)

    setTimeout(() => {
      setSwipeDir(null)
      setAnimating(false)
      if (index + 1 >= deck.length) {
        setFinishing(true)
        setTimeout(() => onComplete(), 1200)
      } else {
        setIndex((i) => i + 1)
      }
    }, 350)
  }, [animating, current, index, deck.length, onComplete, onUpdateTaste])

  if (deck.length === 0) {
    return (
      <div className="screen calibration-screen">
        <p>No gifts match this profile yet. Try adjusting budget.</p>
        <button className="continue-btn" onClick={onComplete}>Continue</button>
      </div>
    )
  }

  if (finishing) {
    return (
      <div className="screen calibration-screen">
        <div className="calibration-finish fade-in">
          <Sparkles size={48} className="calibration-sparkle" />
          <h2>We're learning what they love</h2>
          <p>Curating your personalized gift feed...</p>
          <div className="calibration-finish-bar">
            <div className="calibration-finish-fill" />
          </div>
        </div>
      </div>
    )
  }

  const cardClass = `calibration-card${swipeDir === 'right' ? ' swipe-right' : ''}${swipeDir === 'left' ? ' swipe-left' : ''}`

  return (
    <div className="screen calibration-screen">
      <div className="calibration-header">
        <h2>Quick taste check</h2>
        <p>Would they love this? ({index + 1}/{deck.length})</p>
        <div className="calibration-progress">
          <div className="calibration-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="calibration-card-area">
        <div className={cardClass} key={current.id}>
          <img src={current.image} alt={current.name} className="calibration-card-image" />
          <div className="calibration-card-body">
            <span className="calibration-card-category">{current.category}</span>
            <h3>{current.name}</h3>
            <span className="calibration-card-price">${current.price}</span>
          </div>
          {swipeDir === 'right' && <div className="calibration-stamp love">LOVE IT!</div>}
          {swipeDir === 'left' && <div className="calibration-stamp pass">NOT THEIR STYLE</div>}
        </div>
      </div>

      <div className="calibration-actions">
        <button
          type="button"
          className="calibration-btn pass-btn"
          onClick={() => handleChoice('dislike')}
          disabled={animating}
        >
          <X size={28} />
          <span>Not their style</span>
        </button>
        <button
          type="button"
          className="calibration-btn love-btn"
          onClick={() => handleChoice('love')}
          disabled={animating}
        >
          <Heart size={28} />
          <span>Love it!</span>
        </button>
      </div>
    </div>
  )
}

export default CalibrationSwipe
