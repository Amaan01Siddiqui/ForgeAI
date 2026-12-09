import { useState } from 'react'

function App() {
  const [showChat, setShowChat] = useState(false)

  if (showChat) {
    return (
      <div className="chat-page">
        <button className="back-button" onClick={() => setShowChat(false)}>
          ← Back
        </button>
        <h2>ForgeAI</h2>
        <p className="chat-intro">Tell ForgeAI your goal, equipment, and experience level to get started.</p>

        <div className="chatbot-container">
          <iframe
            src="https://copilotstudio.microsoft.com/environments/Default-7cf48d45-3ddb-4389-a9c1-c115526eb52e/bots/cre46_ForgeAI/webchat?__version__=2"
            style={{ width: "100%", height: "550px", border: "none" }}
            title="ForgeAI Chatbot"
          ></iframe>
        </div>
      </div>
    )
  }

  return (
    <div className="app">

      <section className="hero">
        <p className="eyebrow">AI WORKOUT BUDDY</p>
        <h1>Forge your discipline.</h1>
        <p className="tagline">Your personalized workout plan, built to push you.</p>
        <button onClick={() => setShowChat(true)}>Start your plan</button>
      </section>

      <section className="features">
        <p className="section-label">Built different</p>
        <div className="feature-grid">

          <div className="feature">
            <h3>Personalized</h3>
            <p>Built around your goals, equipment, and body</p>
          </div>

          <div className="feature">
            <h3>Conversational</h3>
            <p>Chat naturally, no long forms to fill out</p>
          </div>

          <div className="feature">
            <h3>Grounded</h3>
            <p>Backed by CDC and ACSM guidelines</p>
          </div>

        </div>
      </section>

      <section className="how-it-works">
        <p className="section-label">How it works</p>
        <div className="steps">

          <div className="step">
            <span className="step-number">01</span>
            <p>Tell ForgeAI your goal, equipment, and experience level</p>
          </div>

          <div className="step">
            <span className="step-number">02</span>
            <p>Get a weekly plan built specifically around you</p>
          </div>

          <div className="step">
            <span className="step-number">03</span>
            <p>Check in anytime for motivation, swaps, or adjustments</p>
          </div>

        </div>
      </section>

      <footer>
        <p>ForgeAI — built by Amaan</p>
      </footer>

    </div>
  )
}

export default App