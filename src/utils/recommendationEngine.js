import { giftDatabase } from '../data/gifts'
import { getOutfitBudgetTier } from './personaToAvatar'

export const EMPTY_TASTE_VECTOR = {
  lovedCategories: [],
  dislikedIds: [],
  dislikedCategories: [],
  lovedIds: [],
  priceAffinity: null,
  calibrationComplete: false,
}

const GIFT_COLOR_MAP = {
  black: 'black',
  white: 'white',
  navy: 'blue',
  red: 'red',
  blue: 'blue',
  green: 'green',
  purple: 'purple',
  pink: 'pink',
  brown: 'brown',
  teal: 'green',
}

export function buildProfileFromPersona(persona) {
  const budgetMap = { low: 75, medium: 150, high: 350 }
  const ageMap = { teen: 16, young: 28, adult: 40, senior: 60 }
  const incomeMap = { low: 'low', medium: 'medium', high: 'high' }

  const hobbies = persona.hobbies || []
  const outfitTier = persona.outfitStyle ? getOutfitBudgetTier(persona.outfitStyle) : null
  // An explicit budget choice always wins; outfit only suggests a tier.
  const budgetTier = persona.budgetTier || outfitTier || 'medium'
  const budget = persona.budget ?? budgetMap[budgetTier] ?? 150
  const age = persona.age ?? ageMap[persona.ageRange] ?? 30
  const favoriteColor = GIFT_COLOR_MAP[persona.favoriteColor] || persona.favoriteColor || 'blue'

  return {
    ...persona,
    hobbies,
    hobby: hobbies[0] || 'tech',
    budget,
    budgetTier,
    age,
    income: incomeMap[budgetTier] || 'medium',
    popularity: persona.popularity ?? 75,
    size: persona.size || 'varies',
    favoriteColor,
  }
}

export function scoreGift(gift, profile, tasteVector = EMPTY_TASTE_VECTOR) {
  if (tasteVector.dislikedIds?.includes(gift.id)) return -1

  let score = 0
  const hobbies = profile.hobbies || (profile.hobby ? [profile.hobby] : [])

  hobbies.forEach((h) => {
    if (gift.hobbyMatch.includes(h)) score += 25
  })

  if (profile.favoriteColor && gift.colors.includes(profile.favoriteColor)) score += 15
  if (profile.size && (gift.size === profile.size || profile.size === 'varies')) score += 10

  if (tasteVector.lovedCategories?.includes(gift.category)) score += 20
  if (tasteVector.dislikedCategories?.includes(gift.category)) score -= 30
  if (tasteVector.lovedIds?.includes(gift.id)) score += 40

  if (tasteVector.priceAffinity != null) {
    const diff = Math.abs(gift.price - tasteVector.priceAffinity)
    score += Math.max(0, 30 - diff / 10)
  }

  score += gift.popularity * 0.2
  return score
}

export function getMatchPercent(gift, profile, tasteVector = EMPTY_TASTE_VECTOR) {
  const raw = scoreGift(gift, profile, tasteVector)
  if (raw < 0) return 0
  // Less compression + a stable per-gift jitter so scores feel varied, not all 99%.
  const jitter = (gift.id * 7) % 5
  return Math.max(58, Math.min(98, Math.round(52 + raw * 0.24 + jitter)))
}

export function getMatchReason(gift, profile) {
  const reasons = []
  const hobbies = profile.hobbies || (profile.hobby ? [profile.hobby] : [])
  const hobbyNames = hobbies.filter((h) => gift.hobbyMatch.includes(h))

  if (hobbyNames.length > 0) {
    reasons.push(`matches their love of ${hobbyNames.join(' & ')}`)
  }
  if (profile.favoriteColor && gift.colors.includes(profile.favoriteColor)) {
    reasons.push(`features their favorite color`)
  }
  if (profile.vibes?.length) {
    const vibe = profile.vibes[0]
    reasons.push(`fits their ${vibe} vibe`)
  }
  if (reasons.length === 0) {
    reasons.push(`popular pick in ${gift.category}`)
  }
  return reasons.slice(0, 2).join(' + ')
}

export function filterGifts(profile, tasteVector = EMPTY_TASTE_VECTOR, options = {}) {
  const { category, excludeIds = [], limit } = options

  return giftDatabase
    .filter((gift) => {
      if (gift.price > profile.budget) return false
      if (gift.popularity < (profile.popularity ?? 50) - 15) return false
      if (gift.minAge > profile.age || gift.maxAge < profile.age) return false
      if (category && category !== 'all' && gift.category !== category) return false
      if (excludeIds.includes(gift.id)) return false
      if (scoreGift(gift, profile, tasteVector) < 0) return false
      return true
    })
    .sort((a, b) => scoreGift(b, profile, tasteVector) - scoreGift(a, profile, tasteVector))
    .slice(0, limit ?? undefined)
}

export function getCalibrationDeck(profile, tasteVector = EMPTY_TASTE_VECTOR, count = 5) {
  const eligible = filterGifts(profile, tasteVector)
  const categoriesSeen = new Set()
  const diverse = []

  for (const gift of eligible) {
    if (!categoriesSeen.has(gift.category)) {
      diverse.push(gift)
      categoriesSeen.add(gift.category)
    }
    if (diverse.length >= count) break
  }

  if (diverse.length < count) {
    for (const gift of eligible) {
      if (!diverse.find((g) => g.id === gift.id)) {
        diverse.push(gift)
      }
      if (diverse.length >= count) break
    }
  }

  return diverse.slice(0, count)
}

export function getRelatedGifts(gift, profile, tasteVector, excludeIds = [], limit = 4) {
  return filterGifts(profile, tasteVector, { category: gift.category, excludeIds: [gift.id, ...excludeIds], limit })
}

export function getDiversifiedGifts(gift, profile, tasteVector, excludeIds = [], limit = 4) {
  return giftDatabase
    .filter((g) => {
      if (g.id === gift.id) return false
      if (excludeIds.includes(g.id)) return false
      if (g.category === gift.category) return false
      if (g.price > profile.budget) return false
      if (g.minAge > profile.age || g.maxAge < profile.age) return false
      return scoreGift(g, profile, tasteVector) >= 0
    })
    .sort((a, b) => scoreGift(b, profile, tasteVector) - scoreGift(a, profile, tasteVector))
    .slice(0, limit)
}

export function getSpeedRoundDeck(profile, tasteVector, count = 10) {
  const deck = filterGifts(profile, tasteVector)
  const shuffled = [...deck].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

export function updateTasteVector(tasteVector, gift, action) {
  const next = { ...tasteVector }

  if (action === 'love') {
    if (!next.lovedCategories.includes(gift.category)) {
      next.lovedCategories = [...next.lovedCategories, gift.category]
    }
    if (!next.lovedIds.includes(gift.id)) {
      next.lovedIds = [...next.lovedIds, gift.id]
    }
    next.priceAffinity = next.priceAffinity == null
      ? gift.price
      : (next.priceAffinity + gift.price) / 2
  } else if (action === 'dislike') {
    if (!next.dislikedIds.includes(gift.id)) {
      next.dislikedIds = [...next.dislikedIds, gift.id]
    }
    if (!next.dislikedCategories.includes(gift.category)) {
      next.dislikedCategories = [...next.dislikedCategories, gift.category]
    }
  }

  return next
}

export function getRecipientDisplayName(profile) {
  const name = profile?.name?.trim()
  if (name) return name
  if (profile?.relationship) return `your ${profile.relationship}`
  return 'them'
}

export function getPersonaSummary(profile) {
  const name = profile.name?.trim()
  const rel = profile.relationship || 'friend'
  const hobbies = (profile.hobbies || []).slice(0, 2).join(' & ') || 'unique tastes'
  const vibes = (profile.vibes || []).slice(0, 1).join('') || ''
  const vibeText = vibes ? `${vibes} ` : ''
  const budget = profile.budget || 150
  if (name) {
    return `Gifts for ${name} — ${vibeText}${hobbies}-loving picks up to $${budget}`
  }
  return `Gifts for your ${vibeText}${hobbies}-loving ${rel} — up to $${budget}`
}
