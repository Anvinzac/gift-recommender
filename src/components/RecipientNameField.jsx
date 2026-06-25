import React from 'react'

function RecipientNameField({ value, onChange, placeholder = 'Their name' }) {
  return (
    <div className="recipient-name-wrap">
      <input
        type="text"
        className="recipient-name-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={24}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Recipient name"
      />
    </div>
  )
}

export default RecipientNameField
