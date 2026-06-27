import React, { useState, useMemo, useCallback, useRef } from 'react'
import { Heart, X, Sparkles } from 'lucide-react'
import { getCalibrationDeck } from '../utils/recommendationEngine'
import GiftImage from './GiftImage'

const PROMPTS = [
  'Would they love this? 🎁',
  'Hot or not… for them? 🔥',
  'Yay or nay? 🤔',
  'Could you see it wrapped? 🎀',
  'Their kind of thing? 👀',
]

const SWIPE_THRESHOLD = 110

function CalibrationSwipe({ profile, tasteVector, onComplete, onUpdateTaste }) {
  const deck = useMemo(
    () => getCalibrationDeck(profile, tasteVector, 5),
    [profile, tasteVector]
  )
  const [index, setIndex] = useState(0)
  const [swipeDir, setSwipeDir] = useState(null)
  const [animating, setAnimating] = useState(false)
  const [finishing, setFinishing] = useState(false)
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false })
  const startRef = useRef(null)
  const offsetRef = useRef(0)

  const current = deck[index]
  const progress = (index / deck.length) * 100

  const commit = useCallback((action) => {
    if (animating || !current) return
    setAnimating(true)
    setSwipeDir(action === 'love' ? 'right' : 'left')
    setDrag({ x: 0, y: 0, active: false })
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

  const onPointerDown = (e) => {
    if (animating) return
    startRef.current = { x: e.clientX, y: e.clientY }
    offsetRef.current = 0
    setDrag({ x: 0, y: 0, active: true })
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!startRef.current) return
    const x = e.clientX - startRef.current.x
    offsetRef.current = x
    setDrag({ x, y: e.clientY - startRef.current.y, active: true })
  }
  const onPointerUp = () => {
    if (!startRef.current) return
    const x = offsetRef.current
    startRef.current = null
    if (x > SWIPE_THRESHOLD) commit('love')
    else if (x < -SWIPE_THRESHOLD) commit('dislike')
    else setDrag({ x: 0, y: 0, active: false })
  }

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
          <h2>Reading their mind… 🧠</h2>
          <p>Curating a feed they'll actually love…</p>
          <div className="calibration-finish-bar">
            <div className="calibration-finish-fill" />
          </div>
        </div>
      </div>
    )
  }

  const dragRot = Math.max(-18, Math.min(18, drag.x / 10))
  const lovePeek = Math.max(0, Math.min(1, drag.x / SWIPE_THRESHOLD))
  const passPeek = Math.max(0, Math.min(1, -drag.x / SWIPE_THRESHOLD))

  const cardStyle = swipeDir
    ? undefined
    : {
        transform: `translate(${drag.x}px, ${drag.y * 0.25}px) rotate(${dragRot}deg)`,
        transition: drag.active ? 'none' : 'transform 0.3s var(--ease-spring)',
      }

  const cardClass = `calibration-card${swipeDir === 'right' ? ' swipe-right' : ''}${swipeDir === 'left' ? ' swipe-left' : ''}${drag.active ? ' dragging' : ''}`
  const prompt = PROMPTS[index % PROMPTS.length]

  return (
    <div className="screen calibration-screen">
      <div className="calibration-header">
        <h2>Quick taste check</h2>
        <p>{prompt} ({index + 1}/{deck.length})</p>
        <div className="calibration-hearts">
          {deck.map((_, i) => (
            <span key={i} className={`calibration-heart-dot ${i < index ? 'filled' : ''}`} />
          ))}
        </div>
      </div>

      <div className="calibration-card-area">
        <div
          className={cardClass}
          key={current.id}
          style={cardStyle}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <GiftImage gift={current} className="calibration-card-image" />
          <div className="calibration-card-body">
            <span className="calibration-card-category">{current.category}</span>
            <h3>{current.name}</h3>
            <span className="calibration-card-price">${current.price}</span>
          </div>
          <div className="calibration-card-tint love" style={{ opacity: lovePeek }} />
          <div className="calibration-card-tint pass" style={{ opacity: passPeek }} />
          {(swipeDir === 'right' || lovePeek > 0.25) && (
            <div className="calibration-stamp love">LOVE IT!</div>
          )}
          {(swipeDir === 'left' || passPeek > 0.25) && (
            <div className="calibration-stamp pass">NOPE</div>
          )}
        </div>
      </div>

      <p className="calibration-drag-hint">👈 Swipe or tap 👉</p>

      <div className="calibration-actions">
        <button
          type="button"
          className="calibration-btn pass-btn"
          onClick={() => commit('dislike')}
          disabled={animating}
        >
          <X size={28} />
          <span>Not their style</span>
        </button>
        <button
          type="button"
          className="calibration-btn love-btn"
          onClick={() => commit('love')}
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
