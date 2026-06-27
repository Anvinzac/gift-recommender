import React, { useState, useRef, useCallback } from 'react'
import { ArrowRight } from 'lucide-react'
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
import { getReaction, STEP_INTRO } from '../data/personaReactions'

const WAVE_COUNT = 4
const MIXED_SECTION_ORDER = [
  'ageRange',
  'hairStyle',
  'outfitStyle',
  'favoriteColor',
  'budgetTier',
  'occasion',
]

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
  const [reaction, setReaction] = useState("Hi! Who am I today? 👋")
  const [reactionKey, setReactionKey] = useState(0)
  const scrollRef = useRef(null)
  const sectionRefs = useRef({})

  const scrollToNextSection = useCallback((currentField) => {
    const idx = MIXED_SECTION_ORDER.indexOf(currentField)
    if (idx < 0 || idx >= MIXED_SECTION_ORDER.length - 1) return

    const nextKey = MIXED_SECTION_ORDER[idx + 1]
    const nextEl = sectionRefs.current[nextKey]
    const scrollRoot = scrollRef.current
    if (!nextEl || !scrollRoot) return

    requestAnimationFrame(() => {
      const rootRect = scrollRoot.getBoundingClientRect()
      const nextRect = nextEl.getBoundingClientRect()
      const dockClearance = 24
      const hiddenBelow = nextRect.top > rootRect.bottom - dockClearance - 48

      if (hiddenBelow) {
        const offset = nextRect.top - rootRect.top + scrollRoot.scrollTop - 12
        scrollRoot.scrollTo({ top: offset, behavior: 'smooth' })
      }
    })
  }, [])

  const triggerPulse = () => {
    setAvatarPulse(true)
    setTimeout(() => setAvatarPulse(false), 500)
  }

  const sayReaction = (field, value) => {
    setReaction(getReaction(field, value))
    setReactionKey((k) => k + 1)
  }

  const updatePersona = (updates) => {
    setPersona((prev) => {
      const next = { ...prev, ...updates }
      if (updates.outfitStyle && !prev.budgetTier) {
        const tier = getOutfitBudgetTier(updates.outfitStyle)
        if (tier) next.budgetTier = tier
      }
      return next
    })
    const [field, value] = Object.entries(updates)[0] || []
    if (field) {
      const reactValue = Array.isArray(value) ? value[value.length - 1] : value
      sayReaction(field, reactValue)
    }
    triggerPulse()
  }

  const handleMixedSelect = (field, value) => {
    updatePersona({ [field]: value })
    scrollToNextSection(field)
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
    onComplete(buildProfileFromPersona(persona))
  }

  const goNext = () => {
    if (wave < WAVE_COUNT - 1) {
      setWave((w) => w + 1)
    } else {
      handleFinish()
    }
  }

  const goBack = () => setWave((w) => Math.max(0, w - 1))

  const canContinue = (() => {
    if (wave === 0) return !!persona.relationship
    if (wave === 1) return persona.hobbies.length >= 1
    if (wave === 2) return persona.vibes.length >= 1
    if (wave === 3) {
      return !!(
        persona.ageRange &&
        persona.hairStyle &&
        persona.outfitStyle &&
        persona.favoriteColor &&
        persona.budgetTier &&
        persona.occasion
      )
    }
    return false
  })()

  const continueLabel = wave === WAVE_COUNT - 1 ? 'See their profile' : 'Continue'

  return (
    <>
      <div className="app-main persona-scroll" ref={scrollRef}>
        <div className="persona-builder-top">
          <p className="persona-welcome-label">✨ Gift Quest</p>
          <div className="persona-avatar-stage">
            <RecipientAvatar persona={persona} pulse={avatarPulse} />
            {reaction && (
              <div key={reactionKey} className="persona-reaction-bubble">
                {reaction}
              </div>
            )}
          </div>
          <RecipientNameField
            value={persona.name}
            onChange={(name) => setPersona((prev) => ({ ...prev, name }))}
            onCommit={(name) => name.trim() && sayReaction('name', name)}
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
            prompt={STEP_INTRO[0].prompt}
            subtitle={STEP_INTRO[0].subtitle}
            chips={relationships}
            selected={persona.relationship}
            onToggle={(id) => updatePersona({ relationship: id })}
            mode="single"
          />
        )}

        {wave === 1 && (
          <PersonaChipWave
            prompt={STEP_INTRO[1].prompt}
            subtitle={STEP_INTRO[1].subtitle}
            chips={hobbies}
            selected={persona.hobbies}
            onToggle={(ids) => updatePersona({ hobbies: ids })}
            mode="multi"
            minSelect={1}
            maxSelect={3}
          />
        )}

        {wave === 2 && (
          <PersonaChipWave
            prompt={STEP_INTRO[2].prompt}
            subtitle={STEP_INTRO[2].subtitle}
            chips={vibes}
            selected={persona.vibes}
            onToggle={(ids) => updatePersona({ vibes: ids })}
            mode="multi"
            minSelect={1}
            maxSelect={2}
          />
        )}

        {wave === 3 && (
          <div className="persona-wave fade-in">
            <div className="persona-wave-header">
              <h2 className="persona-wave-prompt">{STEP_INTRO[3].prompt}</h2>
              <p className="persona-wave-subtitle">{STEP_INTRO[3].subtitle}</p>
            </div>

            <div
              className="persona-mixed-section"
              ref={(el) => { sectionRefs.current.ageRange = el }}
            >
              <h4>Age range</h4>
              <div className="persona-chip-grid compact">
                {ageRanges.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`persona-chip ${persona.ageRange === chip.id ? 'selected' : ''}`}
                    onClick={() => handleMixedSelect('ageRange', chip.id)}
                  >
                    <span className="chip-icon">{chip.icon}</span>
                    <span className="chip-label">{chip.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="persona-mixed-section"
              ref={(el) => { sectionRefs.current.hairStyle = el }}
            >
              <h4>Hair style</h4>
              <div className="persona-chip-grid compact">
                {hairStyles.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`persona-chip ${persona.hairStyle === chip.id ? 'selected' : ''}`}
                    onClick={() => handleMixedSelect('hairStyle', chip.id)}
                  >
                    <span className="chip-icon">{chip.icon}</span>
                    <span className="chip-label">{chip.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="persona-mixed-section"
              ref={(el) => { sectionRefs.current.outfitStyle = el }}
            >
              <h4>Their style</h4>
              <div className="persona-chip-grid compact">
                {outfitStyles.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`persona-chip ${persona.outfitStyle === chip.id ? 'selected' : ''}`}
                    onClick={() => handleMixedSelect('outfitStyle', chip.id)}
                  >
                    <span className="chip-icon">{chip.icon}</span>
                    <span className="chip-label">{chip.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="persona-mixed-section"
              ref={(el) => { sectionRefs.current.favoriteColor = el }}
            >
              <h4>Favorite color</h4>
              <div className="persona-chip-grid chip-grid-colors">
                {avatarColors.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`persona-chip color-chip ${persona.favoriteColor === chip.id ? 'selected' : ''}`}
                    onClick={() => handleMixedSelect('favoriteColor', chip.id)}
                  >
                    <span className="chip-swatch" style={{ background: chip.hex }} />
                    <span className="chip-label">{chip.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="persona-mixed-section"
              ref={(el) => { sectionRefs.current.budgetTier = el }}
            >
              <h4>Budget</h4>
              <div className="persona-chip-grid compact">
                {budgetTiers.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`persona-chip ${persona.budgetTier === chip.id ? 'selected' : ''}`}
                    onClick={() => handleMixedSelect('budgetTier', chip.id)}
                  >
                    <span className="chip-icon">{chip.icon}</span>
                    <span className="chip-label">{chip.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="persona-mixed-section"
              ref={(el) => { sectionRefs.current.occasion = el }}
            >
              <h4>Occasion</h4>
              <div className="persona-chip-grid compact">
                {occasions.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`persona-chip ${persona.occasion === chip.id ? 'selected' : ''}`}
                    onClick={() => handleMixedSelect('occasion', chip.id)}
                  >
                    <span className="chip-icon">{chip.icon}</span>
                    <span className="chip-label">{chip.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="persona-dock" role="toolbar" aria-label="Onboarding actions">
        {wave > 0 && (
          <button type="button" className="persona-back-btn" onClick={goBack}>
            Back
          </button>
        )}
        <button
          type="button"
          className="continue-btn persona-continue-btn"
          onClick={goNext}
          disabled={!canContinue}
        >
          {continueLabel} <ArrowRight size={18} />
        </button>
      </footer>
    </>
  )
}

export default PersonaBuilder
