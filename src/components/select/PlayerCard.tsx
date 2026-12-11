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
          <p>I build things that work in the real world: lead programmer for FRC Team 987, The Highrollers, plus computer vision, hardware builds and full-stack web apps used by real students.</p>
          <ul>
            <li><a href="mailto:kelliecpiano@gmail.com">Email: kelliecpiano@gmail.com</a></li>
            <li><a href="https://github.com/kellieChung" target="_blank" rel="noreferrer">GitHub: kellieChung</a></li>
          </ul>
        </section>
      )}
    </div>
  )
}
