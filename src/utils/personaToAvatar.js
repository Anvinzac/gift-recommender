import { createAvatar } from '@dicebear/core'
import * as adventurerStyle from '@dicebear/adventurer'
import {
  AVATAR_SEED,
  relationships,
  hairStyles,
  outfitStyles,
  vibes,
  hobbies,
  ageRanges,
  budgetTiers,
  occasions,
  avatarColors,
  findChip,
} from '../data/avatarTraits'

const BASE_OPTIONS = {
  seed: AVATAR_SEED,
  radius: 50,
  backgroundColor: ['eef2ff'],
  skinColor: ['ecad80'],
  hairColor: ['724133'],
  hairProbability: 100,
  glassesProbability: 0,
  earringsProbability: 0,
  featuresProbability: 0,
}

const WELCOME_DEFAULTS = {
  hair: ['short05'],
  eyes: ['variant12'],
  mouth: ['variant02'],
  eyebrows: ['variant07'],
}

const ARRAY_KEYS = new Set([
  'base', 'eyes', 'eyebrows', 'mouth', 'features', 'glasses', 'hair', 'earrings',
  'skinColor', 'hairColor', 'backgroundColor',
])

const SCALAR_KEYS = new Set([
  'hairProbability', 'glassesProbability', 'earringsProbability', 'featuresProbability',
  'radius', 'scale', 'rotate',
])

function applyAvatarTraits(target, traits) {
  if (!traits) return
  for (const [key, value] of Object.entries(traits)) {
    if (value === undefined || value === null) continue
    if (SCALAR_KEYS.has(key)) {
      target[key] = value
    } else if (ARRAY_KEYS.has(key)) {
      target[key] = Array.isArray(value) ? [...value] : [value]
    }
  }
}

export function personaToAvatarOptions(persona = {}) {
  const options = { ...BASE_OPTIONS, ...WELCOME_DEFAULTS }

  const hasSelection = persona.relationship || persona.hobbies?.length ||
    persona.vibes?.length || persona.ageRange || persona.hairStyle ||
    persona.outfitStyle || persona.favoriteColor || persona.budgetTier || persona.occasion

  if (!hasSelection) return options

  Object.assign(options, { ...BASE_OPTIONS })

  applyAvatarTraits(options, findChip(relationships, persona.relationship)?.avatar)
  for (const hobbyId of persona.hobbies || []) {
    applyAvatarTraits(options, findChip(hobbies, hobbyId)?.avatar)
  }
  for (const vibeId of persona.vibes || []) {
    applyAvatarTraits(options, findChip(vibes, vibeId)?.avatar)
  }
  applyAvatarTraits(options, findChip(ageRanges, persona.ageRange)?.avatar)
  applyAvatarTraits(options, findChip(hairStyles, persona.hairStyle)?.avatar)
  applyAvatarTraits(options, findChip(outfitStyles, persona.outfitStyle)?.avatar)

  const colorChip = findChip(avatarColors, persona.favoriteColor)
  if (colorChip) {
    options.hairColor = [colorChip.dicebear]
  }

  if (!persona.outfitStyle) {
    applyAvatarTraits(options, findChip(budgetTiers, persona.budgetTier)?.avatar)
  }

  applyAvatarTraits(options, findChip(occasions, persona.occasion)?.avatar)

  if (options.glasses?.length) options.glassesProbability = 100
  if (options.earrings?.length) options.earringsProbability = 100
  if (options.features?.length) options.featuresProbability = 100

  return options
}

export function generateAvatarSvg(persona, size = 200) {
  const options = personaToAvatarOptions(persona)
  return createAvatar(adventurerStyle, { ...options, size }).toString()
}

export function getOutfitBudgetTier(outfitStyleId) {
  return findChip(outfitStyles, outfitStyleId)?.budgetTier ?? null
}
