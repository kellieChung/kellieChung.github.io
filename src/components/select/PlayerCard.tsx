import { useState } from 'react'
import PlaceholderPortrait from './PlaceholderPortrait'

export default function PlayerCard() {
  const [open, setOpen] = useState(false)
  return (
    <div className="player-card-wrap">
      <button className="player-card" aria-expanded={open} aria-controls="about" onClick={() => setOpen(!open)}>
        <span className="pc-avatar" aria-hidden="true"><PlaceholderPortrait color="#ffc8dd" initial="K" label="" /></span>
        <span>
          <span className="pc-label">Player 1</span>
          <span className="pc-name">Kellie Chung</span>
          <span className="pc-main">Main: Robotics / CV</span>
        </span>
      </button>
      {open && (
        <section id="about" className="about frame-card" aria-label="About me">
          <h2>About</h2>
          <p>TODO: a short about-me paragraph.</p>
          <ul>
            <li>TODO: email / contact link</li>
            <li>TODO: GitHub link</li>
            <li>TODO: resume link</li>
          </ul>
        </section>
      )}
    </div>
  )
}
