import React, { useState, useCallback } from 'react'
import { Upload, Image as ImageIcon, Sparkles } from 'lucide-react'

function UploadScreen({ onImageAnalyzed }) {
  const [isDragging, setIsDragging] = useState(false)
  const [preview, setPreview] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [uploaded, setUploaded] = useState(false)

  const simulateImageRecognition = useCallback(async (file) => {
    setIsAnalyzing(true)
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockProfile = {
      hobby: ['music', 'tech', 'fitness'][Math.floor(Math.random() * 3)],
      age: 25 + Math.floor(Math.random() * 30),
      income: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      favoriteColor: ['blue', 'black', 'green', 'purple', 'red'][Math.floor(Math.random() * 5)],
      budget: 50 + Math.floor(Math.random() * 200),
      size: ['small', 'medium', 'large', 'standard'][Math.floor(Math.random() * 4)],
      popularity: 70 + Math.floor(Math.random() * 25)
    }
    
    onImageAnalyzed(mockProfile)
  }, [onImageAnalyzed])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target.result)
        setUploaded(true)
        simulateImageRecognition(file)
      }
      reader.readAsDataURL(file)
    }
  }, [simulateImageRecognition])

  const handleFileSelect = useCallback((e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target.result)
        setUploaded(true)
        simulateImageRecognition(file)
      }
      reader.readAsDataURL(file)
    }
  }, [simulateImageRecognition])

  return (
    <div className="screen upload-screen">
      <h1>Gift Finder</h1>
      <p>Upload a photo of your gift receiver</p>
      
      {!uploaded ? (
        <div
          className={`upload-zone ${isDragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input').click()}
        >
          <Upload className="upload-icon" />
          <span className="upload-text">Drop photo here</span>
          <span className="upload-hint">or click to browse</span>
        </div>
      ) : (
        <div className="preview-container">
          <img src={preview} alt="Uploaded" className="preview-image" />
          {isAnalyzing && (
            <div className="analyzing-overlay">
              <Sparkles className="spinner" />
              <span>Analyzing photo...</span>
            </div>
          )}
        </div>
      )}
      
      <input
        id="file-input"
        type="file"
        accept="image/*"
        className="file-input"
        onChange={handleFileSelect}
      />
    </div>
  )
}

export default UploadScreen
