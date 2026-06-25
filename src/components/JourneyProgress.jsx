import React from 'react'

const STEPS = [
  { id: 'persona', label: 'Persona' },
  { id: 'calibrate', label: 'Calibrate' },
  { id: 'explore', label: 'Explore' },
  { id: 'final', label: 'Picks' },
]

function JourneyProgress({ currentScreen }) {
  const screenToStep = {
    persona: 0,
    reveal: 0,
    calibrate: 1,
    explore: 2,
    speed: 2,
    final: 3,
  }

  const activeIndex = screenToStep[currentScreen] ?? 0

  return (
    <div className="journey-progress">
      {STEPS.map((step, i) => (
        <div key={step.id} className="journey-step-wrap">
          <div className={`journey-dot ${i <= activeIndex ? 'active' : ''} ${i === activeIndex ? 'current' : ''}`}>
            {i < activeIndex && <span className="journey-dot-check">✓</span>}
          </div>
          <span className={`journey-label ${i === activeIndex ? 'current' : ''}`}>{step.label}</span>
          {i < STEPS.length - 1 && (
            <div className={`journey-line ${i < activeIndex ? 'active' : ''}`} />
          )}
        </div>
      ))}
    </div>
  )
}

export default JourneyProgress
