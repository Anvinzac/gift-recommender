import React from 'react'
import { Check } from 'lucide-react'

function PersonaChipWave({
  prompt,
  subtitle,
  chips,
  selected,
  onToggle,
  mode = 'single',
  minSelect = 1,
  maxSelect = 1,
  chipType = 'default',
}) {
  const selectedArr = Array.isArray(selected) ? selected : selected ? [selected] : []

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
    </div>
  )
}

export default PersonaChipWave
