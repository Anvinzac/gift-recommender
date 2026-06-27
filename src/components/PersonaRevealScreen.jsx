import React from 'react'
import { Sparkles, ArrowRight } from 'lucide-react'
import RecipientAvatar from './RecipientAvatar'
import Confetti from './Confetti'
import { getPersonaSummary } from '../utils/recommendationEngine'
import { relationships, hobbies, vibes, occasions } from '../data/avatarTraits'

function PersonaRevealScreen({ profile, onStart }) {
  const summary = getPersonaSummary(profile)
  const displayName = profile.name?.trim()

  const traitChips = [
    profile.relationship && relationships.find((r) => r.id === profile.relationship),
    ...(profile.hobbies || []).map((id) => hobbies.find((h) => h.id === id)).filter(Boolean),
    ...(profile.vibes || []).map((id) => vibes.find((v) => v.id === id)).filter(Boolean),
    profile.occasion && occasions.find((o) => o.id === profile.occasion),
  ].filter(Boolean)

  return (
    <div className="screen persona-reveal-screen">
      <Confetti count={90} />
      <div className="persona-reveal-sparkles">
        <Sparkles className="sparkle-icon" size={32} />
      </div>

      <RecipientAvatar persona={profile} size="large" pulse />

      <div className="persona-reveal-card slide-in">
        <p className="persona-reveal-kicker">Character unlocked</p>
        <h1 className="persona-reveal-title">
          {displayName ? `${displayName} is ready!` : "They're ready!"}
        </h1>
        <p className="persona-reveal-summary">{summary}</p>
        <div className="persona-reveal-traits">
          {traitChips.map((chip, i) => (
            <span
              key={chip.id}
              className="persona-reveal-trait"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {chip.icon} {chip.name}
            </span>
          ))}
        </div>
      </div>

      <button className="continue-btn persona-reveal-cta" onClick={onStart}>
        Start exploring <ArrowRight size={20} />
      </button>
    </div>
  )
}

export default PersonaRevealScreen
