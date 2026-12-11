import { useState } from 'react'
import type { Project } from '../../content/types'

// Lazy YouTube: show a thumbnail button; only load the youtube-nocookie iframe on click.
function YouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false)
  return (
    <div className="video">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button className="video-poster" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="play" aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  )
}

// A scrollable "browser window" with the live site inside it.
function LiveEmbed({ url, title }: { url: string; title: string }) {
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="browser-url">{host}</span>
        <a className="browser-open" href={url} target="_blank" rel="noreferrer">Open in new tab ↗</a>
      </div>
      <iframe src={url} title={title} loading="lazy" />
    </div>
  )
}

export default function Demo({ p }: { p: Project }) {
  const live = p.liveEmbed === false ? undefined : p.links.live
  if (!p.links.video && !live && !p.embeds?.length) return null
  return (
    <section className="demo" aria-labelledby="h-demo">
      <h2 id="h-demo">{live ? "Try It Live" : "Demo"}</h2>
      {live && <p className="demo-hint">This is the live site: scroll and click around inside the window.</p>}
      {live && <LiveEmbed url={live} title={`${p.name} live site`} />}
      {p.embeds?.map((e) => (
        <div className="demo-extra" key={e.url}>
          <h3>{e.title}</h3>
          {e.hint && <p className="demo-hint">{e.hint}</p>}
          <LiveEmbed url={e.url} title={e.title} />
        </div>
      ))}
      {p.links.video && <YouTube id={p.links.video} title={`${p.name} demo video`} />}
    </section>
  )
}
