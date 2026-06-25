import React, { useState } from 'react'
import { User, Heart, DollarSign, Palette, Wallet, Ruler, Star, ArrowRight } from 'lucide-react'
import { hobbies, colors } from '../data/gifts'

function ProfileScreen({ profile, onComplete }) {
  const [adjustedProfile, setAdjustedProfile] = useState({
    hobby: profile.hobby,
    age: profile.age,
    income: profile.income,
    favoriteColor: profile.favoriteColor,
    budget: profile.budget,
    size: profile.size,
    popularity: profile.popularity
  })

  const handleHobbyToggle = (hobbyId) => {
    setAdjustedProfile(prev => ({
      ...prev,
      hobby: prev.hobby === hobbyId ? null : hobbyId
    }))
  }

  const handleSliderChange = (key, value) => {
    setAdjustedProfile(prev => ({ ...prev, [key]: value }))
  }

  const getSliderPercent = (key, min, max) => {
    return ((adjustedProfile[key] - min) / (max - min)) * 100
  }

  return (
    <div className="screen profile-screen">
      <div className="profile-header">
        <div className="profile-avatar" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600 }}>
          {adjustedProfile.age}
        </div>
        <div className="profile-info">
          <h2>Recipient Profile</h2>
          <p>Adjust the detected values below</p>
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <User className="section-icon" />
          Age
        </h3>
        <div className="slider-control">
          <div className="slider-label">
            <span>Years old</span>
            <span className="slider-value">{adjustedProfile.age} years</span>
          </div>
          <div className="slider-track">
            <div 
              className="slider-fill" 
              style={{ width: `${getSliderPercent('age', 5, 80)}%` }}
            />
            <input
              type="range"
              min="5"
              max="80"
              value={adjustedProfile.age}
              onChange={(e) => handleSliderChange('age', parseInt(e.target.value))}
              className="slider-thumb"
              style={{ left: `${getSliderPercent('age', 5, 80)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <Heart className="section-icon" />
          Hobby
        </h3>
        <div className="checkbox-group">
          {hobbies.slice(0, 8).map(hobby => (
            <div
              key={hobby.id}
              className={`checkbox-item ${adjustedProfile.hobby === hobby.id ? 'selected' : ''}`}
              onClick={() => handleHobbyToggle(hobby.id)}
            >
              <div className="checkbox-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="checkbox-label">{hobby.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <DollarSign className="section-icon" />
          Income Level
        </h3>
        <div className="toggle-control">
          <button
            className={`toggle-button ${adjustedProfile.income === 'low' ? 'active' : ''}`}
            onClick={() => setAdjustedProfile(prev => ({ ...prev, income: 'low' }))}
          >
            <span>💵</span>
            Budget Friendly
          </button>
        </div>
        <div className="toggle-control">
          <button
            className={`toggle-button ${adjustedProfile.income === 'medium' ? 'active' : ''}`}
            onClick={() => setAdjustedProfile(prev => ({ ...prev, income: 'medium' }))}
          >
            <span>💰</span>
            Moderate
          </button>
        </div>
        <div className="toggle-control">
          <button
            className={`toggle-button ${adjustedProfile.income === 'high' ? 'active' : ''}`}
            onClick={() => setAdjustedProfile(prev => ({ ...prev, income: 'high' }))}
          >
            <span>💎</span>
            Premium
          </button>
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <Palette className="section-icon" />
          Favorite Color
        </h3>
        <div className="checkbox-group">
          {colors.map(color => (
            <div
              key={color.id}
              className={`checkbox-item ${adjustedProfile.favoriteColor === color.id ? 'selected' : ''}`}
              onClick={() => setAdjustedProfile(prev => ({ ...prev, favoriteColor: color.id }))}
            >
              <div 
                className="checkbox-circle" 
                style={{ background: color.hex, border: color.id === 'white' ? '2px solid #e2e8f0' : 'none' }}
              >
                {adjustedProfile.favoriteColor === color.id && (
                  <svg viewBox="0 0 24 24" fill="none" stroke={color.id === 'white' ? '#6366f1' : 'white'} strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span className="checkbox-label">{color.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <Wallet className="section-icon" />
          Budget Range
        </h3>
        <div className="slider-control">
          <div className="slider-label">
            <span>Max price</span>
            <span className="slider-value">${adjustedProfile.budget}</span>
          </div>
          <div className="slider-track">
            <div 
              className="slider-fill" 
              style={{ width: `${getSliderPercent('budget', 20, 500)}%` }}
            />
            <input
              type="range"
              min="20"
              max="500"
              step="10"
              value={adjustedProfile.budget}
              onChange={(e) => handleSliderChange('budget', parseInt(e.target.value))}
              className="slider-thumb"
              style={{ left: `${getSliderPercent('budget', 20, 500)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <Ruler className="section-icon" />
          Size Preference
        </h3>
        <div className="dropdown-control">
          <label className="dropdown-label">Preferred gift size</label>
          <select
            className="dropdown"
            value={adjustedProfile.size}
            onChange={(e) => setAdjustedProfile(prev => ({ ...prev, size: e.target.value }))}
          >
            <option value="small">Small (Compact)</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
            <option value="standard">Standard</option>
            <option value="varies">Varies</option>
          </select>
        </div>
      </div>

      <div className="adjustment-section">
        <h3>
          <Star className="section-icon" />
          Popularity Preference
        </h3>
        <div className="slider-control">
          <div className="slider-label">
            <span>Trending level</span>
            <span className="slider-value">{adjustedProfile.popularity}%</span>
          </div>
          <div className="slider-track">
            <div 
              className="slider-fill" 
              style={{ width: `${getSliderPercent('popularity', 50, 100)}%` }}
            />
            <input
              type="range"
              min="50"
              max="100"
              value={adjustedProfile.popularity}
              onChange={(e) => handleSliderChange('popularity', parseInt(e.target.value))}
              className="slider-thumb"
              style={{ left: `${getSliderPercent('popularity', 50, 100)}%` }}
            />
          </div>
        </div>
      </div>

      <button className="continue-btn" onClick={onComplete}>
        Find Gifts <ArrowRight style={{ marginLeft: 8, width: 20, height: 20 }} />
      </button>
    </div>
  )
}

export default ProfileScreen
