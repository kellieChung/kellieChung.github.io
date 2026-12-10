import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryItem } from '../../content/types'

export default function Gallery({ items, note }: { items: GalleryItem[]; note?: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const step = useCallback((dir: number) => {
    setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length))
  }, [items.length])

  if (items.length === 0) return null
  const cur = open !== null ? items[open] : null

  return (
    <section className="gallery-section" aria-labelledby="h-gallery">
      <h2 id="h-gallery">Gallery</h2>
      {note && <p className="gallery-note"><span className="redact-swatch" aria-hidden="true" /> {note}</p>}
      <ul className="gallery">
        {items.map((g, i) => (
          <li key={g.src}>
            <button onClick={(e) => { lastTrigger.current = e.currentTarget; setOpen(i) }} aria-label={`Open image: ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" decoding="async" />
            </button>
            <p className="g-caption">{g.caption}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox frame-card"
        aria-label="Image viewer"
        onClose={() => { setOpen(null); lastTrigger.current?.focus() }}
        onClick={(e) => { if (e.target === dialog.current) setOpen(null) }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      >
        {cur && (
          <figure>
            <img src={cur.src} alt={cur.alt} />
            <figcaption>{cur.caption}</figcaption>
          </figure>
        )}
        <div className="lb-controls">
          {items.length > 1 && <button className="btn" onClick={() => step(-1)} aria-label="Previous image">←</button>}
          <button className="btn" onClick={() => setOpen(null)} aria-label="Close">✕</button>
          {items.length > 1 && <button className="btn" onClick={() => step(1)} aria-label="Next image">→</button>}
        </div>
      </dialog>
    </section>
  )
}
