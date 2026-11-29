import type { Episode } from '../../content/types'

const isTodo = (s: string) => s.startsWith('TODO')

export default function Comic({ episode, index, color }: { episode: Episode; index: number; color: string }) {
  return (
    <section className="episode" aria-labelledby={`ep-${index}`}>
      <h3 id={`ep-${index}`} className="ep-title">
        <span className="ep-num" style={{ background: color }}>EP {index + 1}</span> {episode.title}
      </h3>
      <ol className={`comic frame-wood comic-${Math.min(episode.panels.length, 6)}`}>
        {episode.panels.map((pn, k) => (
          <li key={k} className={`panel${isTodo(pn.caption) ? ' panel-todo' : ''}`} style={{ ['--tilt' as string]: `${((k * 5 + index) % 3) - 1}deg` }}>
            {pn.image ? (
              <img src={pn.image} alt={pn.caption} loading="lazy" />
            ) : (
              <div className="panel-placeholder" aria-hidden="true" style={{ background: color }}>
                <span>Panel {k + 1}</span>
              </div>
            )}
            {pn.speech && <p className="speech">{pn.speech}</p>}
            <p className="caption">{pn.caption}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
