import { useState } from 'react'

const CHAT_URL =
  'https://copilotstudio.microsoft.com/environments/Default-7cf48d45-3ddb-4389-a9c1-c115526eb52e/bots/cre46_ForgeAI/webchat?__version__=2'

const features = [
  { icon: '🎯', title: 'Personalized', text: 'Built around your goals, your equipment and your body.' },
  { icon: '💬', title: 'Conversational', text: 'Just chat. No long forms, no spreadsheets to fill out.' },
  { icon: '📚', title: 'Grounded', text: 'Backed by CDC and ACSM physical activity guidelines.' },
]

const steps = [
  { n: '01', title: 'Tell it your story', text: 'Share your goal, equipment and experience level.' },
  { n: '02', title: 'Get your plan', text: 'A weekly plan built specifically around you.' },
  { n: '03', title: 'Stay on track', text: 'Check in anytime for motivation, swaps or adjustments.' },
]

function App() {
  const [showChat, setShowChat] = useState(false)

  if (showChat) {
    return (
      <div className="chat-page">
        <div className="chat-top">
          <button className="back-button" onClick={() => setShowChat(false)}>
            ← Back
          </button>
          <span className="brand">FORGE<span>AI</span></span>
          <span className="chat-spacer" />
        </div>
        <h2>Let's build your plan</h2>
        <p className="chat-intro">Tell ForgeAI your goal, equipment, and experience level to get started.</p>
        <div className="chatbot-container">
          <iframe src={CHAT_URL} title="ForgeAI Chatbot"></iframe>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <nav className="nav">
        <span className="brand">FORGE<span>AI</span></span>
        <button className="nav-cta" onClick={() => setShowChat(true)}>Start</button>
      </nav>

      <section className="hero">
        <div className="glow" />
        <p className="eyebrow"><span className="dot" /> AI WORKOUT BUDDY</p>
        <h1>
          FORGE YOUR <em>DISCIPLINE.</em>
        </h1>
        <p className="tagline">Your personalized workout plan, built to push you. Powered by AI, grounded in real exercise science.</p>
        <div className="hero-actions">
          <button className="cta" onClick={() => setShowChat(true)}>Start your plan →</button>
        </div>

        <div className="chat-preview" aria-hidden="true">
          <div className="bubble user">I want to build muscle with just dumbbells, 4 days a week.</div>
          <div className="bubble bot">
            <b>ForgeAI</b>
            Great setup. Here's a 4-day upper/lower split built around your dumbbells, with progressive overload each week.
          </div>
        </div>
      </section>

      <section className="stats">
        <div><strong>CDC</strong><span>guideline-based</span></div>
        <div><strong>ACSM</strong><span>evidence-backed</span></div>
        <div><strong>24/7</strong><span>always available</span></div>
      </section>

      <section className="features">
        <p className="section-label">Built different</p>
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <p className="section-label">How it works</p>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-number">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <h2>READY TO GET STARTED?</h2>
        <button className="cta" onClick={() => setShowChat(true)}>Start your plan →</button>
      </section>

      <footer>
        <p>ForgeAI — built by Amaan. General fitness info, not medical advice.</p>
      </footer>
    </div>
  )
}

export default App
