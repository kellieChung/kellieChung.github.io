import { Link } from 'react-router-dom'
import { lockedSlots, projects } from '../content'
import type { Team } from '../content/types'
import StatusBadge from './StatusBadge'

const teams: { team: Team; label: string }[] = [
  { team: 'hardware', label: 'Team Hardware' },
  { team: 'software', label: 'Team Software' },
]

export default function ProjectList() {
  return (
    <div className="project-list">
      {teams.map(({ team, label }) => (
        <section key={team} aria-labelledby={`h-${team}`}>
          <h2 id={`h-${team}`}>{label}</h2>
          <ul className="list">
            {projects.filter((p) => p.team === team).map((p) => (
              <li key={p.id} className="frame-cream">
                <span className="swatch" style={{ background: p.color }} aria-hidden="true" />
                <Link to={`/project/${p.id}`}><strong>{p.name}</strong>: {p.title}</Link>{' '}
                <StatusBadge status={p.status} />
                <p>{p.tagline}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section aria-labelledby="h-locked">
        <h2 id="h-locked">Coming Soon</h2>
        <ul className="list">
          {lockedSlots.map((s) => <li key={s.id} className="locked frame-cream">{s.label} (Coming Soon)</li>)}
        </ul>
      </section>
    </div>
  )
}
