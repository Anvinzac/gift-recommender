import React from 'react'
import { Check, ArrowRight } from 'lucide-react'

function PersonaChipWave({
  prompt,
  subtitle,
  chips,
  selected,
  onToggle,
  mode = 'single',
  minSelect = 1,
  maxSelect = 1,
  onContinue,
  onBack,
  showBack = false,
  chipType = 'default',
}) {
  const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []
  const canContinue = selectedArr.length >= minSelect

  const handleChipClick = (chipId) => {
    if (mode === 'single') {
      onToggle(chipId)
      return
    }
    if (selectedArr.includes(chipId)) {
      onToggle(selectedArr.filter((id) => id !== chipId))
    } else if (selectedArr.length < maxSelect) {
      onToggle([...selectedArr, chipId])
    }
  }

  const isSelected = (chipId) => {
    if (mode === 'single') return selected === chipId
    return selectedArr.includes(chipId)
  }

  return (
    <div className="persona-wave fade-in">
      <div className="persona-wave-header">
        <h2 className="persona-wave-prompt">{prompt}</h2>
        {subtitle && <p className="persona-wave-subtitle">{subtitle}</p>}
      </div>

      <div className={`persona-chip-grid ${chipType === 'color' ? 'chip-grid-colors' : ''}`}>
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className={`persona-chip ${isSelected(chip.id) ? 'selected' : ''} ${chipType === 'color' ? 'color-chip' : ''}`}
            onClick={() => handleChipClick(chip.id)}
            style={chip.hex ? { '--chip-color': chip.hex } : undefined}
          >
            {chip.icon && <span className="chip-icon">{chip.icon}</span>}
            {chip.hex && (
              <span className="chip-swatch" style={{ background: chip.hex }} />
            )}
            <span className="chip-label">{chip.name || chip.label}</span>
            {isSelected(chip.id) && (
              <span className="chip-check"><Check size={14} /></span>
            )}
          </button>
        ))}
      </div>

      {mode === 'multi' && (
        <p className="persona-select-hint">
          Pick {minSelect}{maxSelect > minSelect ? `–${maxSelect}` : ''} ({selectedArr.length} selected)
        </p>
      )}

      <div className="persona-wave-actions">
        {showBack && (
          <button type="button" className="persona-back-btn" onClick={onBack}>
            Back
          </button>
        )}
        <button
          type="button"
          className="continue-btn persona-continue-btn"
          onClick={onContinue}
          disabled={!canContinue}
        >
          Continue <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}

export default PersonaChipWave
