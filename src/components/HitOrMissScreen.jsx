import React, { useState, useCallback, useEffect, useRef } from 'react'
import { Heart, X, Zap, Timer, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react'
import { getSpeedRoundDeck } from '../utils/recommendationEngine'
import Confetti from './Confetti'
import GiftImage from './GiftImage'

const CARDS_PER_ROUND = 10
const TIMER_SECONDS = 5

function HitOrMissScreen({ profile, tasteVector, onComplete, onBack }) {
  const [deck, setDeck] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [kept, setKept] = useState([])
  const [missed, setMissed] = useState([])
  const [swipeDirection, setSwipeDirection] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS)
  const [finished, setFinished] = useState(false)
  const timerRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    const roundDeck = getSpeedRoundDeck(profile, tasteVector, CARDS_PER_ROUND)
    setDeck(roundDeck)
  }, [profile, tasteVector])

  const currentGift = deck[currentIndex]

  const handleAction = useCallback((action) => {
    if (isAnimating || finished || !currentGift) return
    clearInterval(timerRef.current)
    setIsAnimating(true)
    setSwipeDirection(action)

    if (action === 'hit') {
      setKept((prev) => [...prev, currentGift])
    } else {
      setMissed((prev) => [...prev, currentGift])
    }

    setTimeout(() => {
      setIsAnimating(false)
      setSwipeDirection(null)
      const next = currentIndex + 1
      if (next >= deck.length) {
        setFinished(true)
      } else {
        setCurrentIndex(next)
      }
    }, 350)
  }, [isAnimating, finished, currentGift, currentIndex, deck.length])

  useEffect(() => {
    if (!currentGift || finished) return
    setTimeLeft(TIMER_SECONDS)
    startTimeRef.current = Date.now()
    timerRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000
      const remaining = Math.max(0, TIMER_SECONDS - elapsed)
      setTimeLeft(remaining)
      if (remaining <= 0) {
        clearInterval(timerRef.current)
        handleAction('miss')
      }
    }, 50)
    return () => clearInterval(timerRef.current)
  }, [currentIndex, finished, currentGift, handleAction])

  const handleDone = useCallback(() => {
    onComplete(kept, missed)
  }, [onComplete, kept, missed])

  if (!currentGift && !finished) {
    return (
      <div className="screen hitormiss-screen">
        <div className="hitormiss-loading">
          <div className="hitormiss-loading-spinner" />
          <p>Building your speed deck...</p>
        </div>
      </div>
    )
  }

  if (finished) {
    return (
      <div className="screen hitormiss-screen">
        {kept.length > 0 && <Confetti count={70} />}
        <div className="hitormiss-results fade-in">
          <div className="hitormiss-results-icon">
            <Zap size={48} />
          </div>
          <h1>Speed Round Complete! ⚡</h1>
          <p className="hitormiss-results-subtitle">
            {kept.length > 0
              ? `${kept.length} fresh ${kept.length === 1 ? 'pick' : 'picks'} added to your shortlist 🎉`
              : 'Tough crowd! Nothing made the cut this round.'}
          </p>
          <div className="hitormiss-results-stats">
            <div className="hitormiss-stat hit-stat">
              <CheckCircle2 size={24} />
              <span className="hitormiss-stat-value">{kept.length}</span>
              <span className="hitormiss-stat-label">Kept</span>
            </div>
            <div className="hitormiss-stat miss-stat">
              <XCircle size={24} />
              <span className="hitormiss-stat-value">{missed.length}</span>
              <span className="hitormiss-stat-label">Passed</span>
            </div>
          </div>
          <button type="button" className="hitormiss-done-btn" onClick={handleDone}>
            Back to Explore
          </button>
        </div>
      </div>
    )
  }

  const progressPercent = (currentIndex / deck.length) * 100
  const timerPercent = (timeLeft / TIMER_SECONDS) * 100
  const cardClass = `hitormiss-card${swipeDirection === 'hit' ? ' swipe-right' : ''}${swipeDirection === 'miss' ? ' swipe-left' : ''}`

  return (
    <div className="screen hitormiss-screen">
      <div className="speed-round-top">
        <button type="button" className="speed-back-btn" onClick={onBack}>
          <ArrowLeft size={18} /> Back
        </button>
        <span className="speed-round-label">Speed Round</span>
      </div>

      <div className="hitormiss-header">
        <div className="hitormiss-progress-row">
          <div className="hitormiss-progress-bar">
            <div className="hitormiss-progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <span className="hitormiss-counter">{currentIndex + 1}/{deck.length}</span>
        </div>
        <div className="hitormiss-score-row">
          <span className="hitormiss-kept">❤️ {kept.length}</span>
          <span className="hitormiss-missed">✕ {missed.length}</span>
        </div>
      </div>

      <div className="hitormiss-card-area">
        <div className={cardClass} key={currentGift.id}>
          <div className="hitormiss-timer-bar">
            <div
              className={`hitormiss-timer-fill ${timerPercent < 20 ? 'urgent' : ''}`}
              style={{ width: `${timerPercent}%` }}
            />
          </div>
          <div className="hitormiss-card-image-wrap">
            <GiftImage gift={currentGift} className="hitormiss-card-image" />
            <div className="hitormiss-card-image-overlay" />
          </div>
          <div className="hitormiss-card-body">
            <h2 className="hitormiss-card-name">{currentGift.name}</h2>
            <div className="hitormiss-card-meta">
              <span className="hitormiss-card-price">${currentGift.price}</span>
              <span className="hitormiss-card-category">{currentGift.category}</span>
              <span className="hitormiss-card-shop">{currentGift.shop}</span>
            </div>
          </div>
          {swipeDirection === 'hit' && (
            <div className="hitormiss-stamp stamp-hit">HIT!</div>
          )}
          {swipeDirection === 'miss' && (
            <div className="hitormiss-stamp stamp-miss">MISS!</div>
          )}
        </div>

        <div className="hitormiss-card-hitflash" style={{ opacity: swipeDirection === 'hit' ? 1 : 0 }} />
        <div className="hitormiss-card-missflash" style={{ opacity: swipeDirection === 'miss' ? 1 : 0 }} />
      </div>

      <div className="hitormiss-actions">
        <button
          type="button"
          className="hitormiss-btn miss-btn"
          onClick={() => handleAction('miss')}
          disabled={isAnimating}
        >
          <X size={28} />
        </button>
        <div className="hitormiss-timer-label">
          <Timer size={14} />
          <span>{Math.ceil(timeLeft)}s</span>
        </div>
        <button
          type="button"
          className="hitormiss-btn hit-btn"
          onClick={() => handleAction('hit')}
          disabled={isAnimating}
        >
          <Heart size={28} />
        </button>
      </div>
    </div>
  )
}

export default HitOrMissScreen
