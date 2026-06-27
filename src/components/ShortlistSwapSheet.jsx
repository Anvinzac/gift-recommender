import React from 'react'
import { ArrowRightLeft, X } from 'lucide-react'
import GiftImage from './GiftImage'

function ShortlistSwapSheet({ incoming, outgoing, onSwap, onDismiss }) {
  if (!incoming || !outgoing) return null

  return (
    <div className="swap-sheet-overlay" role="dialog" aria-modal="true">
      <div className="swap-sheet">
        <button type="button" className="swap-sheet-close" onClick={onDismiss} aria-label="Close">
          <X size={20} />
        </button>

        <h3 className="swap-sheet-title">Shortlist full!</h3>
        <p className="swap-sheet-sub">
          Drop your weakest pick to grab this one — you only get 5 slots.
        </p>

        <div className="swap-sheet-compare">
          <div className="swap-card swap-card-in">
            <span className="swap-label swap-label-new">Incoming</span>
            <GiftImage gift={incoming} className="swap-thumb" />
            <span className="swap-name">{incoming.name}</span>
            <span className="swap-price">${incoming.price}</span>
          </div>

          <div className="swap-arrow" aria-hidden>
            <ArrowRightLeft size={22} />
          </div>

          <div className="swap-card swap-card-out">
            <span className="swap-label swap-label-drop">Weakest link</span>
            <GiftImage gift={outgoing} className="swap-thumb" />
            <span className="swap-name">{outgoing.name}</span>
            <span className="swap-price">${outgoing.price}</span>
          </div>
        </div>

        <button type="button" className="swap-confirm-btn" onClick={onSwap}>
          Swap it — make room
        </button>
        <button type="button" className="swap-dismiss-btn" onClick={onDismiss}>
          Keep my current 5
        </button>
      </div>
    </div>
  )
}

export default ShortlistSwapSheet
