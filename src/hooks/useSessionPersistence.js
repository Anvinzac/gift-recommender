import { useEffect } from 'react'

const STORAGE_KEY = 'gift-recommender-session-v3'

export function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveSession(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore quota errors
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

export function useSessionPersistence(state) {
  const { currentScreen, userProfile, tasteVector, favorites, shortlist, hitList, calibrationLikes } = state

  useEffect(() => {
    if (currentScreen === 'persona' && !userProfile) return
    saveSession({
      currentScreen,
      userProfile,
      tasteVector,
      favorites,
      shortlist,
      hitList,
      calibrationLikes,
    })
  }, [currentScreen, userProfile, tasteVector, favorites, shortlist, hitList, calibrationLikes])
}
