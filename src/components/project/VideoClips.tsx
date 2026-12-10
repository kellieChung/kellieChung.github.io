import { useRef, useState } from 'react'
import type { Clip, Project } from '../../content/types'

// Silent looping clips: poster first (preload none), native controls.
function ClipVideo({ clip, vref, tag }: { clip: Clip; vref?: React.Ref<HTMLVideoElement>; tag?: 'before' | 'after' }) {
  return (
    <figure className={`clip${tag ? ` clip-${tag}` : ''}${clip.portrait ? ' clip-portrait' : ''}`}>
      <div className="clip-frame">
        {tag && <span className={`clip-tag tag-${tag}`}>{tag === 'before' ? 'Before' : 'After'}</span>}
        <video ref={vref} src={clip.src} poster={clip.poster} muted={!clip.audio} loop={!clip.audio} playsInline controls preload="none"
          aria-label={`${tag ? `${tag}: ` : ''}${clip.label}`} />
      </div>
      <figcaption><strong>{clip.label}</strong> {clip.caption}</figcaption>
    </figure>
  )
}

export default function VideoClips({ p }: { p: Project }) {
  const a = useRef<HTMLVideoElement>(null)
  const b = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  if (!p.progress && !p.clips?.length) return null

  const toggleBoth = () => {
    const vids = [a.current, b.current].filter(Boolean) as HTMLVideoElement[]
    if (playing) vids.forEach((v) => v.pause())
    else vids.forEach((v) => { v.currentTime = 0; void v.play() })
    setPlaying(!playing)
  }

  return (
    <>
      {p.progress && (
        <section className="progress" aria-labelledby="h-progress">
          <h2 id="h-progress">Before &amp; After</h2>
          <p className="progress-title">{p.progress.title}</p>
          <div className="compare">
            <ClipVideo clip={p.progress.before} vref={a} tag="before" />
            <span className="compare-arrow" aria-hidden="true"><img className="arrow" src="/ui/arrow-right.png" alt="" /></span>
            <ClipVideo clip={p.progress.after} vref={b} tag="after" />
          </div>
          <button className="btn btn-wood compare-play" onClick={toggleBoth}>
            {playing ? '❚❚ Pause both' : '▶ Play both side by side'}
          </button>
          {p.progress.note && <p className="progress-note">{p.progress.note}</p>}
        </section>
      )}
      {!!p.clips?.length && (
        <section className="clips" aria-labelledby="h-clips">
          <h2 id="h-clips">In Action</h2>
          <div className="clips-grid">{p.clips.map((c) => <ClipVideo key={c.src} clip={c} />)}</div>
        </section>
      )}
    </>
  )
}
