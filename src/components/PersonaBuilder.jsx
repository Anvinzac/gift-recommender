import React, { useState } from 'react'
import RecipientAvatar from './RecipientAvatar'
import RecipientNameField from './RecipientNameField'
import PersonaChipWave from './PersonaChipWave'
import {
  relationships,
  hobbies,
  vibes,
  ageRanges,
  budgetTiers,
  occasions,
  avatarColors,
  hairStyles,
  outfitStyles,
} from '../data/avatarTraits'
import { buildProfileFromPersona } from '../utils/recommendationEngine'
import { getOutfitBudgetTier } from '../utils/personaToAvatar'

const WAVE_COUNT = 4

function PersonaBuilder({ onComplete, initialWave = 0 }) {
  const [wave, setWave] = useState(initialWave)
  const [persona, setPersona] = useState({
    name: '',
    relationship: null,
    ageRange: null,
    hobbies: [],
    vibes: [],
    hairStyle: null,
    outfitStyle: null,
    favoriteColor: null,
    budgetTier: null,
    occasion: null,
  })
  const [avatarPulse, setAvatarPulse] = useState(false)

  const triggerPulse = () => {
    setAvatarPulse(true)
    setTimeout(() => setAvatarPulse(false), 400)
  }

  const updatePersona = (updates) => {
    setPersona((prev) => {
      const next = { ...prev, ...updates }
      if (updates.outfitStyle) {
        const tier = getOutfitBudgetTier(updates.outfitStyle)
        if (tier) next.budgetTier = tier
      }
      return next
    })
    triggerPulse()
  }

  const selectedPills = [
    persona.relationship && relationships.find((r) => r.id === persona.relationship),
    persona.ageRange && ageRanges.find((a) => a.id === persona.ageRange),
    persona.hairStyle && hairStyles.find((h) => h.id === persona.hairStyle),
    persona.outfitStyle && outfitStyles.find((o) => o.id === persona.outfitStyle),
    ...persona.hobbies.map((id) => hobbies.find((h) => h.id === id)).filter(Boolean),
    ...persona.vibes.map((id) => vibes.find((v) => v.id === id)).filter(Boolean),
    persona.favoriteColor && avatarColors.find((c) => c.id === persona.favoriteColor),
    persona.budgetTier && budgetTiers.find((b) => b.id === persona.budgetTier),
    persona.occasion && occasions.find((o) => o.id === persona.occasion),
  ].filter(Boolean)

  const handleFinish = () => {
    const profile = buildProfileFromPersona(persona)
    onComplete(profile)
  }

  const goNext = () => {
    if (wave < WAVE_COUNT - 1) {
      setWave((w) => w + 1)
    } else {
      handleFinish()
    }
  }

  const goBack = () => setWave((w) => Math.max(0, w - 1))

  return (
    <div className="screen persona-builder-screen">
      <div className="persona-builder-top">
        <p className="persona-welcome-label">Gift Finder</p>
        <RecipientAvatar persona={persona} pulse={avatarPulse} />
        <RecipientNameField
          value={persona.name}
          onChange={(name) => setPersona((prev) => ({ ...prev, name }))}
        />
        {selectedPills.length > 0 && (
          <div className="persona-pill-row">
            {selectedPills.map((pill) => (
              <span key={pill.id} className="persona-pill">
                {pill.icon && <span>{pill.icon}</span>}
                {pill.name || pill.label}
              </span>
            ))}
          </div>
        )}
        <div className="persona-wave-dots">
          {Array.from({ length: WAVE_COUNT }).map((_, i) => (
            <span key={i} className={`wave-dot ${i <= wave ? 'active' : ''}`} />
          ))}
        </div>
      </div>

      {wave === 0 && (
        <PersonaChipWave
          prompt="Who are you shopping for?"
          subtitle="Tap to describe your gift receiver"
          chips={relationships}
          selected={persona.relationship}
          onToggle={(id) => updatePersona({ relationship: id })}
          mode="single"
          onContinue={goNext}
        />
      )}

      {wave === 1 && (
        <PersonaChipWave
          prompt="What are they into?"
          subtitle="Pick up to 3 — each updates their look"
          chips={hobbies}
          selected={persona.hobbies}
          onToggle={(ids) => updatePersona({ hobbies: ids })}
          mode="multi"
          minSelect={1}
          maxSelect={3}
          onContinue={goNext}
          onBack={goBack}
          showBack
        />
      )}

      {wave === 2 && (
        <PersonaChipWave
          prompt="What's their vibe?"
          subtitle="Pick 1–2 personality traits"
          chips={vibes}
          selected={persona.vibes}
          onToggle={(ids) => updatePersona({ vibes: ids })}
          mode="multi"
          minSelect={1}
          maxSelect={2}
          onContinue={goNext}
          onBack={goBack}
          showBack
        />
      )}

      {wave === 3 && (
        <div className="persona-wave fade-in">
          <div className="persona-wave-header">
            <h2 className="persona-wave-prompt">Gift style & budget</h2>
            <p className="persona-wave-subtitle">A few final touches</p>
          </div>

          <div className="persona-mixed-section">
            <h4>Age range</h4>
            <div className="persona-chip-grid compact">
              {ageRanges.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`persona-chip ${persona.ageRange === chip.id ? 'selected' : ''}`}
                  onClick={() => updatePersona({ ageRange: chip.id })}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  <span className="chip-label">{chip.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="persona-mixed-section">
            <h4>Hair style</h4>
            <div className="persona-chip-grid compact">
              {hairStyles.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`persona-chip ${persona.hairStyle === chip.id ? 'selected' : ''}`}
                  onClick={() => updatePersona({ hairStyle: chip.id })}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  <span className="chip-label">{chip.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="persona-mixed-section">
            <h4>Their style</h4>
            <div className="persona-chip-grid compact">
              {outfitStyles.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`persona-chip ${persona.outfitStyle === chip.id ? 'selected' : ''}`}
                  onClick={() => updatePersona({ outfitStyle: chip.id })}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  <span className="chip-label">{chip.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="persona-mixed-section">
            <h4>Favorite color</h4>
            <div className="persona-chip-grid chip-grid-colors">
              {avatarColors.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`persona-chip color-chip ${persona.favoriteColor === chip.id ? 'selected' : ''}`}
                  onClick={() => updatePersona({ favoriteColor: chip.id })}
                >
                  <span className="chip-swatch" style={{ background: chip.hex }} />
                  <span className="chip-label">{chip.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="persona-mixed-section">
            <h4>Budget</h4>
            <div className="persona-chip-grid compact">
              {budgetTiers.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`persona-chip ${persona.budgetTier === chip.id ? 'selected' : ''}`}
                  onClick={() => updatePersona({ budgetTier: chip.id, outfitStyle: null })}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  <span className="chip-label">{chip.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="persona-mixed-section">
            <h4>Occasion</h4>
            <div className="persona-chip-grid compact">
              {occasions.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  className={`persona-chip ${persona.occasion === chip.id ? 'selected' : ''}`}
                  onClick={() => updatePersona({ occasion: chip.id })}
                >
                  <span className="chip-icon">{chip.icon}</span>
                  <span className="chip-label">{chip.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="persona-wave-actions">
            <button type="button" className="persona-back-btn" onClick={goBack}>Back</button>
            <button
              type="button"
              className="continue-btn persona-continue-btn"
              onClick={goNext}
              disabled={!persona.ageRange || !persona.hairStyle || !persona.outfitStyle || !persona.favoriteColor || !persona.budgetTier || !persona.occasion}
            >
              See their profile
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PersonaBuilder
