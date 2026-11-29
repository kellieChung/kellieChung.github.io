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

function LiveEmbed({ url, title }: { url: string; title: string }) {
  const [show, setShow] = useState(false)
  return show ? (
    <div className="live-embed"><iframe src={url} title={title} loading="lazy" /></div>
  ) : (
    <button className="btn" onClick={() => setShow(true)}>Load live demo here</button>
  )
}

export default function Demo({ p }: { p: Project }) {
  if (!p.links.video && !p.links.live) return null
  return (
    <section className="demo" aria-labelledby="h-demo">
      <h2 id="h-demo">Demo</h2>
      {p.links.video && <YouTube id={p.links.video} title={`${p.name} demo video`} />}
      {!p.links.video && p.links.live && <LiveEmbed url={p.links.live} title={`${p.name} live demo`} />}
    </section>
  )
}
