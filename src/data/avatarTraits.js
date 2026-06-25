/**
 * Persona chips mapped to DiceBear Adventurer option enums.
 * https://www.dicebear.com/styles/adventurer/
 */

export const AVATAR_SEED = 'gift-receiver'

export const avatarColors = [
  { id: 'black', name: 'Black', hex: '#1a1a1a', dicebear: '2c1b18' },
  { id: 'white', name: 'Platinum', hex: '#e8e8e8', dicebear: 'e8e1e1' },
  { id: 'navy', name: 'Navy', hex: '#1e3a5f', dicebear: '4a312c' },
  { id: 'red', name: 'Auburn', hex: '#ef4444', dicebear: 'c93305' },
  { id: 'blue', name: 'Blue', hex: '#3b82f6', dicebear: '25557c' },
  { id: 'green', name: 'Green', hex: '#22c55e', dicebear: '456f20' },
  { id: 'purple', name: 'Purple', hex: '#a855f7', dicebear: '6a4e35' },
  { id: 'pink', name: 'Rose', hex: '#ec4899', dicebear: 'd6b370' },
  { id: 'brown', name: 'Brown', hex: '#92400e', dicebear: '724133' },
  { id: 'teal', name: 'Teal', hex: '#14b8a6', dicebear: '3d4e69' },
]

export const relationships = [
  {
    id: 'partner',
    name: 'Partner',
    icon: '💑',
    avatar: { hair: ['long03'], eyes: ['variant05'], mouth: ['variant02'], eyebrows: ['variant02'] },
  },
  {
    id: 'parent',
    name: 'Parent',
    icon: '👨‍👧',
    avatar: { hair: ['short03'], eyes: ['variant01'], mouth: ['variant01'], eyebrows: ['variant03'] },
  },
  {
    id: 'sibling',
    name: 'Sibling',
    icon: '👫',
    avatar: { hair: ['short11'], eyes: ['variant12'], mouth: ['variant09'], eyebrows: ['variant08'] },
  },
  {
    id: 'friend',
    name: 'Friend',
    icon: '🤝',
    avatar: { hair: ['long08'], eyes: ['variant12'], mouth: ['variant02'], eyebrows: ['variant07'] },
  },
  {
    id: 'coworker',
    name: 'Coworker',
    icon: '💼',
    avatar: { hair: ['short05'], glasses: ['variant01'], eyes: ['variant01'], mouth: ['variant01'] },
  },
  {
    id: 'other',
    name: 'Someone else',
    icon: '✨',
    avatar: { hair: ['long01'], eyes: ['variant03'], mouth: ['variant03'] },
  },
]

export const hairStyles = [
  { id: 'short01', name: 'Short & neat', icon: '✂️', avatar: { hair: ['short01'] } },
  { id: 'long03', name: 'Long & flowing', icon: '💇', avatar: { hair: ['long03'] } },
  { id: 'long08', name: 'Curly', icon: '🌀', avatar: { hair: ['long08'] } },
  { id: 'long15', name: 'Big & bold', icon: '💥', avatar: { hair: ['long15'] } },
  { id: 'short09', name: 'Sporty', icon: '🏃', avatar: { hair: ['short09'] } },
  { id: 'long01', name: 'Bob cut', icon: '👩', avatar: { hair: ['long01'] } },
  { id: 'long10', name: 'Neat bun', icon: '🎀', avatar: { hair: ['long10'] } },
  { id: 'short16', name: 'Silver fox', icon: '🎩', avatar: { hair: ['short16'] } },
]

export const outfitStyles = [
  { id: 'casual', name: 'Casual', icon: '🧥', avatar: { hair: ['short07'], mouth: ['variant02'] }, budgetTier: 'medium' },
  { id: 'creative', name: 'Creative', icon: '👕', avatar: { hair: ['long08'], earrings: ['variant02'] }, budgetTier: 'low' },
  { id: 'simple', name: 'Simple', icon: '👔', avatar: { hair: ['short01'], mouth: ['variant01'] }, budgetTier: 'low' },
  { id: 'smart', name: 'Smart', icon: '🤵', avatar: { hair: ['short05'], glasses: ['variant01'] }, budgetTier: 'high' },
  { id: 'cozy', name: 'Cozy', icon: '🧶', avatar: { hair: ['long05'], features: ['blush'] }, budgetTier: 'high' },
  { id: 'outdoorsy', name: 'Outdoorsy', icon: '🦺', avatar: { hair: ['short12'], features: ['freckles'] }, budgetTier: 'medium' },
  { id: 'classic', name: 'Classic', icon: '🧣', avatar: { hair: ['short03'], eyebrows: ['variant01'] }, budgetTier: 'medium' },
]

export const vibes = [
  {
    id: 'adventurous',
    name: 'Adventurous',
    icon: '🏔️',
    avatar: { eyes: ['variant12'], mouth: ['variant09'], eyebrows: ['variant10'], backgroundColor: ['ffedd5'] },
  },
  {
    id: 'cozy',
    name: 'Cozy',
    icon: '🛋️',
    avatar: { eyes: ['variant03'], mouth: ['variant04'], features: ['blush'], backgroundColor: ['fef3c7'] },
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    icon: '◻️',
    avatar: { eyes: ['variant01'], mouth: ['variant01'], eyebrows: ['variant01'], backgroundColor: ['e2e8f0'] },
  },
  {
    id: 'trendy',
    name: 'Trendy',
    icon: '✨',
    avatar: { eyes: ['variant05'], glasses: ['variant03'], earrings: ['variant04'], backgroundColor: ['fae8ff'] },
  },
  {
    id: 'practical',
    name: 'Practical',
    icon: '🔧',
    avatar: { eyes: ['variant01'], mouth: ['variant01'], eyebrows: ['variant03'], backgroundColor: ['eef2ff'] },
  },
  {
    id: 'creative',
    name: 'Creative',
    icon: '🎭',
    avatar: { eyes: ['variant14'], mouth: ['variant15'], hair: ['long15'], backgroundColor: ['f3e8ff'] },
  },
]

export const hobbies = [
  { id: 'music', name: 'Music', icon: '🎵', avatar: { glasses: ['variant02'], earrings: ['variant03'] } },
  { id: 'gaming', name: 'Gaming', icon: '🎮', avatar: { glasses: ['variant05'], hair: ['short11'] } },
  { id: 'fitness', name: 'Fitness', icon: '💪', avatar: { hair: ['short09'], features: ['freckles'] } },
  { id: 'cooking', name: 'Cooking', icon: '👨‍🍳', avatar: { mouth: ['variant04'], features: ['blush'] } },
  { id: 'reading', name: 'Reading', icon: '📚', avatar: { glasses: ['variant01'] } },
  { id: 'photography', name: 'Photo', icon: '📷', avatar: { glasses: ['variant03'] } },
  { id: 'art', name: 'Art', icon: '🎨', avatar: { hair: ['long15'], earrings: ['variant05'] } },
  { id: 'tech', name: 'Tech', icon: '💻', avatar: { glasses: ['variant04'], hair: ['short05'] } },
  { id: 'travel', name: 'Travel', icon: '✈️', avatar: { hair: ['long05'], glasses: ['variant03'] } },
  { id: 'sports', name: 'Sports', icon: '⚽', avatar: { hair: ['short09'], features: ['freckles'] } },
  { id: 'yoga', name: 'Yoga', icon: '🧘', avatar: { hair: ['long10'], eyes: ['variant03'] } },
  { id: 'home', name: 'Home', icon: '🏠', avatar: { hair: ['long01'], features: ['blush'] } },
  { id: 'gardening', name: 'Garden', icon: '🌱', avatar: { hair: ['long08'], features: ['freckles'] } },
  { id: 'fashion', name: 'Fashion', icon: '👗', avatar: { earrings: ['variant04'], glasses: ['variant03'] } },
  { id: 'brewing', name: 'Brewing', icon: '🍺', avatar: { features: ['mustache'], featuresProbability: 80 } },
]

export const ageRanges = [
  { id: 'teen', name: 'Teen (13–19)', icon: '🧒', avatar: { hair: ['short01'], skinColor: ['f5d0c5'] } },
  { id: 'young', name: '20s–30s', icon: '🧑', avatar: { hair: ['short05'], skinColor: ['ecad80'] } },
  { id: 'adult', name: '40s–50s', icon: '👤', avatar: { hair: ['short03'], skinColor: ['d08b5b'] } },
  { id: 'senior', name: '60+', icon: '👴', avatar: { hair: ['short16'], skinColor: ['ae5d29'], features: ['mustache'], featuresProbability: 60 } },
]

export const budgetTiers = [
  { id: 'low', name: 'Budget-friendly', label: '$', icon: '💵', avatar: { hair: ['short01'] } },
  { id: 'medium', name: 'Moderate', label: '$$', icon: '💰', avatar: { hair: ['short07'] } },
  { id: 'high', name: 'Splurge', label: '$$$', icon: '💎', avatar: { hair: ['short05'], glasses: ['variant01'] } },
]

export const occasions = [
  { id: 'birthday', name: 'Birthday', icon: '🎂', avatar: { mouth: ['variant09'], eyes: ['variant12'], features: ['blush'] } },
  { id: 'holiday', name: 'Holiday', icon: '🎄', avatar: { mouth: ['variant02'], backgroundColor: ['dcfce7'] } },
  { id: 'justbecause', name: 'Just because', icon: '💝', avatar: { mouth: ['variant02'], eyes: ['variant05'] } },
  { id: 'anniversary', name: 'Anniversary', icon: '💍', avatar: { eyes: ['variant05'], mouth: ['variant02'], earrings: ['variant01'] } },
]

export const chipCatalog = {
  relationships,
  hairStyles,
  outfitStyles,
  vibes,
  hobbies,
  ageRanges,
  budgetTiers,
  occasions,
  avatarColors,
}

export function findChip(collection, id) {
  return collection.find((c) => c.id === id)
}
