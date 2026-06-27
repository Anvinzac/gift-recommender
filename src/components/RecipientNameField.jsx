import React from 'react'
import { X } from 'lucide-react'

function RecipientNameField({ value, onChange, onCommit, placeholder = 'Their name' }) {
  const hasValue = Boolean(value?.length)

  const handleClear = () => {
    onChange('')
    onCommit?.('')
  }

  return (
    <div className="recipient-name-wrap">
      <input
        type="text"
        className="recipient-name-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => onCommit?.(e.target.value)}
        placeholder={placeholder}
        maxLength={24}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Recipient name"
      />
      {hasValue && (
        <button
          type="button"
          className="recipient-name-clear"
          onClick={handleClear}
          aria-label="Clear name"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}

export default RecipientNameField
