import { lazy, Suspense, useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import type { Project } from '../../content/types'

const ModelViewer = lazy(() => import('./ModelViewer'))

/* True when the window is wide enough for the side margins to hold tidbits. */
export function useSidelines() {
  const q = '(min-width: 1800px)'
  const [on, setOn] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => { const m = matchMedia(q); const f = () => setOn(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  return on
}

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

/* Wide screens: photos, logo drafts, sideline clips and CAD models become taped tidbits down the side margins. */
export function Sidelines({ p }: { p: Project }) {
  const items: { key: string; node: ReactNode; wide?: boolean }[] = []
  p.photos?.forEach((ph) => items.push({ key: ph.src, node: <><img src={ph.src} alt={ph.alt} loading="lazy" /><figcaption>{ph.caption}</figcaption></> }))
  if (p.logoEvolution) items.push({ key: 'logo', node: (
    <>
      <p className="tid-title">logo evolution</p>
      <ol className="tid-logos">{p.logoEvolution.map((l) => <li key={l.src}><img src={l.src} alt={l.label} loading="lazy" /><span>{l.label}</span></li>)}</ol>
    </>
  ) })
  p.clips?.filter((c) => c.sideline).forEach((c) => items.push({ key: c.src, node: (
    <><video src={c.src} poster={c.poster} muted loop autoPlay playsInline aria-label={c.caption} /><figcaption>{c.label.toLowerCase()}</figcaption></>
  ) }))
  if (p.models) items.push({ key: 'cad', wide: true, node: (
    <><p className="tid-title">the CAD files (drag me!)</p><Suspense fallback={<p>loading…</p>}><ModelViewer parts={p.models} compact /></Suspense></>
  ) })
  if (!items.length) return null
  return (
    <div className="scrap-margins">
      {items.map((it, i) => {
        const left = i % 2 === 0
        const style = { top: `${3 + (i * 88) / Math.max(items.length, 2)}%`, [left ? 'left' : 'right']: 0, rotate: `${left ? -1 : 1} * ${2 + (i % 3) * 1.5}deg` } as CSSProperties
        style.rotate = `${(left ? -1 : 1) * (2 + (i % 3) * 1.5)}deg`
        return <figure key={it.key} className={`margin-photo${it.wide ? ' margin-cad' : ''}`} style={style}>{it.node}</figure>
      })}
    </div>
  )
}
