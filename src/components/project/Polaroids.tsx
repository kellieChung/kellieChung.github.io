import type { Project } from '../../content/types'

export default function Polaroids({ p }: { p: Project }) {
  if (!p.photos?.length) return null
  return (
    <section className="polaroids" aria-labelledby="h-photos">
      <h2 id="h-photos">From the Scrapbook</h2>
      <ul>
        {p.photos.map((ph) => (
          <li key={ph.src}>
            <figure>
              <img src={ph.src} alt={ph.alt} loading="lazy" />
              <figcaption>{ph.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* On wide screens the same photos are scattered as taped polaroids down the side margins. */
export function PhotoMargins({ photos }: { photos: NonNullable<Project['photos']> }) {
  const spots = [
    { side: 'left', top: '4%', rot: -6 }, { side: 'right', top: '12%', rot: 5 }, { side: 'left', top: '34%', rot: 4 },
    { side: 'right', top: '46%', rot: -5 }, { side: 'left', top: '64%', rot: -3 }, { side: 'right', top: '78%', rot: 6 },
  ]
  return (
    <div className="scrap-margins" aria-hidden="true">
      {photos.slice(0, spots.length).map((ph, i) => {
        const sp = spots[i]
        return (
          <figure key={ph.src} className="margin-photo" style={{ top: sp.top, [sp.side]: 0, rotate: `${sp.rot}deg` }}>
            <img src={ph.src} alt="" loading="lazy" />
            <figcaption>{ph.caption}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}
