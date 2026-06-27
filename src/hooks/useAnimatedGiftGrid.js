import { useState, useEffect, useRef, useCallback, useMemo } from 'react'

export const SLOT_COUNT = 9
export const COUNTDOWN_MS = 7000
export const STAGGER_MS = 2000
const TICK_MS = 40
const EXIT_MS = 480
const ENTER_MS = 420
export const POST_PAUSE_MS = 3500

function buildUsedIds(slots) {
  return new Set(slots.map((s) => s.gift?.id).filter(Boolean))
}

function pickNextGift(pool, excludeIds) {
  return pool.find((g) => !excludeIds.has(g.id)) || null
}

function initSlots(pool, count, excludeIds = new Set()) {
  const used = new Set(excludeIds)
  const slots = []
  for (let i = 0; i < count; i += 1) {
    const gift = pickNextGift(pool, used)
    if (!gift) break
    used.add(gift.id)
    slots.push({
      slotId: `slot-${i}`,
      gift,
      phase: 'waiting',
      progress: 0,
      instanceKey: `${gift.id}-${Date.now()}-${i}`,
    })
  }
  return slots
}

function revealSlot(setSlots, index) {
  setSlots((prev) => {
    if (!prev[index] || prev[index].phase !== 'waiting') return prev
    return prev.map((s, i) => (i === index ? { ...s, phase: 'entering' } : s))
  })
  setTimeout(() => {
    setSlots((prev) =>
      prev.map((s, i) => (i === index && s.phase === 'entering' ? { ...s, phase: 'active' } : s))
    )
  }, ENTER_MS)
}

export function useAnimatedGiftGrid({ pool, blockedIds, shortlistPaused }) {
  const [slots, setSlots] = useState([])
  const [streak, setStreak] = useState(0)
  const [missed, setMissed] = useState(0)
  const [gracePause, setGracePause] = useState(false)
  const blockedRef = useRef(blockedIds)
  const staggerTimers = useRef([])
  blockedRef.current = blockedIds

  const poolKey = useMemo(() => pool.map((g) => g.id).join(','), [pool])
  const frozen = shortlistPaused || gracePause

  useEffect(() => {
    if (shortlistPaused) {
      setGracePause(true)
      return undefined
    }
    const t = setTimeout(() => setGracePause(false), POST_PAUSE_MS)
    return () => clearTimeout(t)
  }, [shortlistPaused])

  useEffect(() => {
    staggerTimers.current.forEach(clearTimeout)
    staggerTimers.current = []

    const next = initSlots(pool, SLOT_COUNT, blockedIds)
    setSlots(next)
    setStreak(0)
    setMissed(0)

    next.forEach((_, index) => {
      const t = setTimeout(() => revealSlot(setSlots, index), index * STAGGER_MS)
      staggerTimers.current.push(t)
    })

    return () => {
      staggerTimers.current.forEach(clearTimeout)
      staggerTimers.current = []
    }
  }, [poolKey])

  const activateSlot = useCallback((slotId) => {
    setSlots((prev) =>
      prev.map((s) => (s.slotId === slotId ? { ...s, phase: 'entering', progress: 0 } : s))
    )
    setTimeout(() => {
      setSlots((prev) =>
        prev.map((s) => (s.slotId === slotId && s.phase === 'entering' ? { ...s, phase: 'active' } : s))
      )
    }, ENTER_MS)
  }, [])

  const refillSlot = useCallback((slotId, reason = 'expire') => {
    setSlots((prev) => {
      const used = buildUsedIds(prev)
      blockedRef.current.forEach((id) => used.add(id))
      const gift = pickNextGift(pool, used)
      if (!gift) {
        return prev.map((s) =>
          s.slotId === slotId ? { ...s, phase: 'empty', gift: null, progress: 0 } : s
        )
      }
      if (reason === 'expire') setMissed((n) => n + 1)
      return prev.map((s) =>
        s.slotId === slotId
          ? {
              ...s,
              gift,
              phase: 'waiting',
              progress: 0,
              instanceKey: `${gift.id}-${Date.now()}`,
            }
          : s
      )
    })

    const t = setTimeout(() => activateSlot(slotId), STAGGER_MS)
    staggerTimers.current.push(t)
  }, [pool, activateSlot])

  const rotateSlot = useCallback((slotId, reason = 'expire') => {
    setSlots((prev) =>
      prev.map((s) => (s.slotId === slotId ? { ...s, phase: 'exiting' } : s))
    )
    setTimeout(() => refillSlot(slotId, reason), EXIT_MS)
  }, [refillSlot])

  useEffect(() => {
    const interval = setInterval(() => {
      if (frozen) return

      setSlots((prev) => {
        let expired = null
        const next = prev.map((s) => {
          if (s.phase !== 'active' || !s.gift) return s
          const progress = s.progress + TICK_MS / COUNTDOWN_MS
          if (progress >= 1) {
            expired = s.slotId
            return { ...s, progress: 1 }
          }
          return { ...s, progress }
        })
        if (expired) {
          setTimeout(() => rotateSlot(expired, 'expire'), 0)
        }
        return next
      })
    }, TICK_MS)
    return () => clearInterval(interval)
  }, [frozen, rotateSlot])

  const shortlistGift = useCallback((slotId) => {
    setStreak((n) => n + 1)
    rotateSlot(slotId, 'saved')
  }, [rotateSlot])

  const passGift = useCallback((slotId) => {
    setStreak(0)
    rotateSlot(slotId, 'pass')
  }, [rotateSlot])

  return {
    slots,
    streak,
    missed,
    shortlistGift,
    passGift,
    frozen,
  }
}
