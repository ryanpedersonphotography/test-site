import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top">Northstar<span>.</span></a>
        <div className="nav-links">
          <a href="#method">How it works</a>
          <a href="#notes">Notes</a>
        </div>
        <a className="nav-cta" href="#join">Join the list</a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">A calmer way to plan</p>
          <h1>Make room for<br /><em>what matters.</em></h1>
          <p className="lede">Northstar is a thoughtful workspace for people who want to move their best ideas forward, one clear week at a time.</p>
          <a className="button" href="#join">Find your focus <span aria-hidden="true">→</span></a>
        </div>
        <div className="visual" aria-label="A weekly planner preview">
          <div className="sun" />
          <div className="paper">
            <div className="paper-top"><span>Week 23</span><span>June 2026</span></div>
            <p className="paper-title">This week</p>
            <div className="focus-item"><i />Finish the first draft</div>
            <div className="focus-item"><i />Walk before breakfast</div>
            <div className="focus-item done"><i />Call Mom</div>
            <div className="paper-line" />
            <p className="paper-note">Leave space for the unexpected.</p>
          </div>
          <div className="scribble">one thing at a time</div>
        </div>
      </section>

      <section className="principles" id="method">
        <p className="eyebrow">Built for real life</p>
        <div className="principles-grid">
          <article><span>01</span><h2>See the whole picture.</h2><p>Your plans, commitments, and quiet ambitions in one gentle view.</p></article>
          <article><span>02</span><h2>Choose less, finish more.</h2><p>Make a short list with room to think, change your mind, and breathe.</p></article>
          <article><span>03</span><h2>Return to yourself.</h2><p>A weekly rhythm that helps you notice what is working and what can wait.</p></article>
        </div>
      </section>

      <section className="join" id="join">
        <div><p className="eyebrow">Early access</p><h2>A little more<br /><em>space in your day.</em></h2></div>
        <form onSubmit={handleSubmit}>
          {submitted ? <p className="success">You’re on the list. See you soon.</p> : <><label htmlFor="email">Email address</label><div className="email-row"><input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required /><button type="submit" aria-label="Join the list">→</button></div></>}
        </form>
      </section>

      <footer id="notes"><span>© 2026 Northstar</span><span>Made for thoughtful days.</span></footer>
    </main>
  )
}

export default App
