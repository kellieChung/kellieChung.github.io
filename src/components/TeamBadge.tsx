import type { Team } from '../content/types'

export default function TeamBadge({ team }: { team: Team }) {
  return <span className={`badge badge-team-${team}`}>{team === 'hardware' ? 'Hardware' : 'Software'}</span>
}
