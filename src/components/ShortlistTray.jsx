import React, { useState } from 'react'
import { ChevronUp, ChevronDown, X, Trophy } from 'lucide-react'

function ShortlistTray({ favorites, shortlist, onRemove, onFinal, canSeeTop3 }) {
  const [expanded, setExpanded] = useState(false)
  const allItems = [...favorites, ...shortlist].filter(
    (g, i, arr) => arr.findIndex((t) => t.id === g.id) === i
  )

  if (allItems.length === 0) return null

  return (
    <div className={`shortlist-tray ${expanded ? 'expanded' : ''}`}>
      <button
        type="button"
        className="shortlist-tray-header"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="shortlist-tray-thumbs">
          {allItems.slice(0, 4).map((gift) => (
            <img key={gift.id} src={gift.image} alt="" className="shortlist-thumb" />
          ))}
          {allItems.length > 4 && (
            <span className="shortlist-more">+{allItems.length - 4}</span>
          )}
        </div>
        <span className="shortlist-count">{allItems.length} saved</span>
        {expanded ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
      </button>

      {expanded && (
        <div className="shortlist-tray-body fade-in">
          <div className="shortlist-tray-list">
            {allItems.map((gift) => (
              <div key={gift.id} className="shortlist-tray-item">
                <img src={gift.image} alt={gift.name} />
                <div className="shortlist-tray-item-info">
                  <span className="shortlist-item-name">{gift.name}</span>
                  <span className="shortlist-item-price">${gift.price}</span>
                </div>
                <button
                  type="button"
                  className="shortlist-remove-btn"
                  onClick={() => onRemove(gift)}
                  aria-label="Remove"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {canSeeTop3 && (
        <button type="button" className="shortlist-final-btn" onClick={onFinal}>
          <Trophy size={16} />
          See Top 3 Picks
        </button>
      )}
    </div>
  )
}

export default ShortlistTray
