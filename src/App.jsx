import React, { useState, useCallback } from 'react'
import PersonaBuilder from './components/PersonaBuilder'
import PersonaRevealScreen from './components/PersonaRevealScreen'
import CalibrationSwipe from './components/CalibrationSwipe'
import DiscoveryScreen from './components/DiscoveryScreen'
import FinalScreen from './components/FinalScreen'
import HitOrMissScreen from './components/HitOrMissScreen'
import JourneyProgress from './components/JourneyProgress'
import { EMPTY_TASTE_VECTOR, updateTasteVector } from './utils/recommendationEngine'
import { loadSession, clearSession, useSessionPersistence } from './hooks/useSessionPersistence'

const APP_VERSION = '3-adventurer'
if (typeof window !== 'undefined' && localStorage.getItem('gift-app-version') !== APP_VERSION) {
  localStorage.clear()
  localStorage.setItem('gift-app-version', APP_VERSION)
}

const SHORTLIST_MAX = 5

function App() {
  const saved = loadSession()

  const [currentScreen, setCurrentScreen] = useState(saved?.currentScreen || 'persona')
  const [userProfile, setUserProfile] = useState(saved?.userProfile || null)
  const [tasteVector, setTasteVector] = useState(saved?.tasteVector || { ...EMPTY_TASTE_VECTOR })
  const [favorites, setFavorites] = useState(saved?.favorites || [])
  const [shortlist, setShortlist] = useState(saved?.shortlist || [])
  const [hitList, setHitList] = useState(saved?.hitList || [])
  const [calibrationLikes, setCalibrationLikes] = useState(saved?.calibrationLikes || 0)

  useSessionPersistence({
    currentScreen,
    userProfile,
    tasteVector,
    favorites,
    shortlist,
    hitList,
    calibrationLikes,
  })

  const handlePersonaComplete = useCallback((profile) => {
    setUserProfile(profile)
    setCurrentScreen('reveal')
  }, [])

  const handleRevealStart = useCallback(() => {
    setCurrentScreen('calibrate')
  }, [])

  const handleCalibrationUpdate = useCallback((gift, action) => {
    setTasteVector((prev) => updateTasteVector(prev, gift, action))
    if (action === 'love') {
      setCalibrationLikes((n) => n + 1)
    }
  }, [])

  const handleCalibrationComplete = useCallback(() => {
    setTasteVector((prev) => ({ ...prev, calibrationComplete: true }))
    setCurrentScreen('explore')
  }, [])

  const handleAddToShortlist = useCallback((gift) => {
    setShortlist((prev) => {
      if (prev.some((g) => g.id === gift.id)) return prev
      if (prev.length >= SHORTLIST_MAX) return prev
      return [...prev, gift]
    })
    setFavorites((prev) => {
      if (prev.some((g) => g.id === gift.id)) return prev
      return [...prev, gift]
    })
  }, [])

  const handleSwapShortlist = useCallback((removeGift, addGift) => {
    setShortlist((prev) => {
      const without = prev.filter((g) => g.id !== removeGift.id)
      return [...without, addGift]
    })
    setFavorites((prev) => {
      const without = prev.filter((g) => g.id !== removeGift.id)
      return [...without, addGift]
    })
  }, [])

  const handleDislike = useCallback((gift) => {
    setTasteVector((prev) => updateTasteVector(prev, gift, 'dislike'))
  }, [])

  const handleSpeedRoundComplete = useCallback((keptGifts) => {
    setShortlist((prev) => {
      const existing = new Set(prev.map((g) => g.id))
      const newItems = keptGifts.filter((g) => !existing.has(g.id))
      return [...prev, ...newItems].slice(0, SHORTLIST_MAX)
    })
    setFavorites((prev) => {
      const existing = new Set(prev.map((g) => g.id))
      const newItems = keptGifts.filter((g) => !existing.has(g.id))
      return [...prev, ...newItems].slice(0, SHORTLIST_MAX)
    })
    setHitList((prev) => {
      const existing = new Set(prev.map((g) => g.id))
      const newKept = keptGifts.filter((g) => !existing.has(g.id))
      return [...prev, ...newKept]
    })
    setCurrentScreen('explore')
  }, [])

  const handleRemoveFromShortlist = useCallback((gift) => {
    setFavorites((prev) => prev.filter((g) => g.id !== gift.id))
    setShortlist((prev) => prev.filter((g) => g.id !== gift.id))
  }, [])

  const handleRestart = useCallback(() => {
    clearSession()
    setCurrentScreen('persona')
    setUserProfile(null)
    setTasteVector({ ...EMPTY_TASTE_VECTOR })
    setFavorites([])
    setShortlist([])
    setHitList([])
    setCalibrationLikes(0)
  }, [])

  const showProgress = ['persona', 'reveal', 'calibrate', 'explore', 'speed', 'final'].includes(currentScreen)

  return (
    <div className="app">
      {showProgress && <JourneyProgress currentScreen={currentScreen} />}

      {currentScreen === 'persona' ? (
        <PersonaBuilder onComplete={handlePersonaComplete} />
      ) : (
        <main className="app-main">
      {currentScreen === 'reveal' && userProfile && (
        <PersonaRevealScreen profile={userProfile} onStart={handleRevealStart} />
      )}

      {currentScreen === 'calibrate' && userProfile && (
        <CalibrationSwipe
          profile={userProfile}
          tasteVector={tasteVector}
          onUpdateTaste={handleCalibrationUpdate}
          onComplete={handleCalibrationComplete}
        />
      )}

      {currentScreen === 'explore' && userProfile && (
        <DiscoveryScreen
          profile={userProfile}
          tasteVector={tasteVector}
          shortlist={shortlist}
          calibrationLikes={calibrationLikes}
          onAddToShortlist={handleAddToShortlist}
          onRemoveFromShortlist={handleRemoveFromShortlist}
          onSwapShortlist={handleSwapShortlist}
          onDislike={handleDislike}
          onFinal={() => setCurrentScreen('final')}
          onSpeedRound={() => setCurrentScreen('speed')}
        />
      )}

      {currentScreen === 'speed' && userProfile && (
        <HitOrMissScreen
          profile={userProfile}
          tasteVector={tasteVector}
          onComplete={handleSpeedRoundComplete}
          onBack={() => setCurrentScreen('explore')}
        />
      )}

      {currentScreen === 'final' && (
        <FinalScreen
          favorites={favorites}
          shortlist={shortlist}
          profile={userProfile}
          onRestart={handleRestart}
        />
      )}
        </main>
      )}
    </div>
  )
}

export default App
