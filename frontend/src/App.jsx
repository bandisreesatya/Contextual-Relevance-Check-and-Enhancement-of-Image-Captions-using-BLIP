
import { useState } from 'react'
import './App.css'

function App() {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [userCaption, setUserCaption] = useState('')
  const [aiCaption, setAiCaption] = useState('')
  const [score, setScore] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleImageChange = (event) => {
    const selectedImage = event.target.files[0]

    if (selectedImage) {
      setImage(selectedImage)
      setPreview(URL.createObjectURL(selectedImage))
      setAiCaption('')
      setScore(null)
      setError('')
    }
  }

  const compareCaptions = async () => {
    if (!image || !userCaption.trim()) {
      setError('Please upload an image and enter a caption.')
      return
    }

    setLoading(true)
    setError('')
    setAiCaption('')
    setScore(null)

    const formData = new FormData()
    formData.append('file', image)
    formData.append('user_caption', userCaption)

    try {
      const response = await fetch('http://127.0.0.1:8000/compare', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Failed to compare captions.')
      }

      const data = await response.json()

      setAiCaption(data.ai_caption)
      setScore(data.similarity_score)

    } catch (err) {
      setError('Unable to connect to the backend. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>CaptionIQ</h1>
      <p className="subtitle">Image Caption Relevance Checker</p>

      <div className="container">
        <h2>Upload Your Image</h2>

        <input type="file" accept="image/*" onChange={handleImageChange} />

        {preview && (
          <div className="preview">
            <img src={preview} alt="Selected preview" />
          </div>
        )}

        <h2>Enter Your Caption</h2>

        <textarea
          rows="4"
          placeholder="Describe what you see in the image..."
          value={userCaption}
          onChange={(e) => setUserCaption(e.target.value)}
        />

        <button onClick={compareCaptions} disabled={loading}>
          {loading ? 'Comparing...' : 'Compare Captions'}
        </button>

        {error && <p className="error">{error}</p>}

        {aiCaption && (
          <div className="results">
            <h2>AI Generated Caption</h2>
            <p>{aiCaption}</p>

            <h2>Similarity Score</h2>
            <p className="score">{score}%</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
