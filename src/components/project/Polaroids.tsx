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
