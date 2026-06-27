/**
 * Witty one-liners the recipient avatar "says" as you build their persona.
 * Keyed by chip id; falls back to playful generics per field.
 */

const RELATIONSHIP = {
  partner: "Aww, shopping for your person? 💘",
  parent: "Gifting a parent — big bonus points 🌟",
  sibling: "Sibling gift? Out-gift them. Obviously.",
  friend: "A real one. Let's spoil them 🤝",
  coworker: "Office legend incoming. Keep it classy 💼",
  other: "Mystery recipient. Intriguing… ✨",
}

const HOBBY = {
  music: "🎵 Certified vibe curator detected.",
  gaming: "🎮 GG. Loot incoming.",
  fitness: "💪 Beast mode unlocked.",
  cooking: "👨‍🍳 Chef's kiss energy.",
  reading: "📚 One more chapter… always.",
  photography: "📷 Say cheese!",
  art: "🎨 A creative soul, noted.",
  tech: "💻 Gadget gremlin spotted.",
  travel: "✈️ Always one trip from happy.",
  sports: "⚽ Team player, literally.",
  yoga: "🧘 Inner peace, outer glow.",
  home: "🏠 Cozy connoisseur.",
  gardening: "🌱 Plant parent of the year.",
  fashion: "👗 Serving looks already.",
  brewing: "🍺 Hops enthusiast. Cheers!",
}

const VIBE = {
  adventurous: "🏔️ Go-big-or-go-home type.",
  cozy: "🛋️ Soft blanket royalty.",
  minimalist: "◻️ Less, but make it nice.",
  trendy: "✨ Two steps ahead of the trend.",
  practical: "🔧 'Will I use it?' — their motto.",
  creative: "🎭 Beautifully unpredictable.",
}

const FIELD_GENERIC = {
  ageRange: ["Got it, locking in the look 👀", "Updating the glow-up…"],
  hairStyle: ["Ooh, fresh 'do! 💇", "Now we're styling."],
  outfitStyle: ["Looking sharp! 🤩", "The fit is fitting."],
  favoriteColor: ["Great color choice 🎨", "That's the one."],
  budgetTier: ["Budget set. Let's hunt 🎯", "Noted — no surprises at checkout."],
  occasion: ["The big day! 🎉", "Occasion locked in."],
  name: ["Nice to meet you! 👋", "Love the name."],
}

const FALLBACK = ["Looking good! ✨", "Ooh, nice pick.", "Love it. Keep going!", "Yes, that's so them."]

let fallbackIdx = 0

export function getReaction(field, value) {
  if (field === 'relationship' && RELATIONSHIP[value]) return RELATIONSHIP[value]
  if (field === 'hobbies' && HOBBY[value]) return HOBBY[value]
  if (field === 'vibes' && VIBE[value]) return VIBE[value]
  if (FIELD_GENERIC[field]) {
    const arr = FIELD_GENERIC[field]
    return arr[Math.floor(Math.random() * arr.length)]
  }
  const line = FALLBACK[fallbackIdx % FALLBACK.length]
  fallbackIdx += 1
  return line
}

export const STEP_INTRO = {
  0: { prompt: 'Who are we spoiling?', subtitle: "Tap your gift receiver — I'll come to life ✨" },
  1: { prompt: "What lights them up?", subtitle: 'Pick up to 3 — watch me transform' },
  2: { prompt: "What's their energy?", subtitle: 'Pick 1–2 — choose their aura' },
  3: { prompt: 'A few final touches', subtitle: 'Last details and your character is ready' },
}
