import type { CSSProperties } from 'react'

/* Original hand-drawn-style doodle stickers (ink outline + pastel fill), used to give project pages a scrapbook feel. */

const INK = '#5a3328'
const s = { stroke: INK, strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const DOODLES = {
  // loafing cat with a tiny "mlem"
  cat: (
    <svg viewBox="0 0 120 90" fill="none">
      <path d="M18 70c-4-22 6-40 26-44l2-16 12 12c8-1 16 0 23 3l12-11 1 17c10 8 12 22 8 39z" fill="#f6c9a8" {...s} />
      <path d="M44 48c2 3 5 3 7 0M70 48c2 3 5 3 7 0" {...s} />
      <path d="M57 56l3 3 3-3M60 59v3c0 4 4 4 4 0" {...s} />
      <path d="M64 62c1 4 4 5 5 2" fill="#ff8fa3" {...s} strokeWidth={2.4} />
      <path d="M30 56l-12-3M30 61l-12 2M90 56l12-3M90 61l12 2" {...s} strokeWidth={2.4} />
      <path d="M100 72c10-4 14-14 8-22" {...s} />
      <ellipse cx="38" cy="56" rx="5" ry="3" fill="#ffb3c6" stroke="none" />
      <ellipse cx="83" cy="56" rx="5" ry="3" fill="#ffb3c6" stroke="none" />
    </svg>
  ),
  // cat batting at a cursor (camera mouse)
  catCursor: (
    <svg viewBox="0 0 130 100" fill="none">
      <path d="M92 10l18 44-10-3-6 12-5-3 6-12-11-1z" fill="#fff" {...s} />
      <path d="M14 92c-2-20 6-34 22-38l1-14 10 10c7-1 13 0 19 3l10-9 1 14c8 7 10 19 7 34z" fill="#c9c9d6" {...s} />
      <path d="M38 70c2 2 4 2 6 0M58 70c2 2 4 2 6 0" {...s} />
      <path d="M48 76l3 2 3-2" {...s} />
      <path d="M78 66c6-6 10-14 10-14" {...s} />
      <circle cx="88" cy="50" r="5" fill="#c9c9d6" {...s} />
    </svg>
  ),
  dog: (
    <svg viewBox="0 0 110 100" fill="none">
      <path d="M28 40c0-18 12-28 27-28s27 10 27 28v14c0 18-12 30-27 30S28 72 28 54z" fill="#f3dcb5" {...s} />
      <path d="M30 30c-14-2-20 14-14 32 4 4 10 2 12-4M80 30c14-2 20 14 14 32-4 4-10 2-12-4" fill="#b98a62" {...s} />
      <circle cx="44" cy="48" r="3.5" fill={INK} /><circle cx="66" cy="48" r="3.5" fill={INK} />
      <path d="M50 60h10l-5 5z" fill={INK} {...s} strokeWidth={2} />
      <path d="M55 65v4c0 5-7 5-8 1M55 69c0 5 7 5 8 1" {...s} strokeWidth={2.6} />
      <path d="M52 72c0 8 6 8 6 0" fill="#ff8fa3" {...s} strokeWidth={2.4} />
    </svg>
  ),
  // sleepy crescent moon with a nightcap
  moon: (
    <svg viewBox="0 0 110 110" fill="none">
      <path d="M70 14A42 42 0 1 0 96 76 34 34 0 0 1 70 14z" fill="#fde9a2" {...s} />
      <path d="M38 58c3 3 7 3 10 0M60 66c3 3 7 3 10 0" {...s} />
      <path d="M50 78c4 3 9 3 12 0" {...s} />
      <ellipse cx="40" cy="68" rx="5" ry="3" fill="#ffb3c6" stroke="none" />
      <text x="78" y="30" fontFamily="Caveat, cursive" fontSize="20" fill={INK}>z</text>
      <text x="90" y="16" fontFamily="Caveat, cursive" fontSize="14" fill={INK}>z</text>
    </svg>
  ),
  // the moon, but it's cheese (classic moon meme energy)
  moonCheese: (
    <svg viewBox="0 0 120 100" fill="none">
      <path d="M10 80L100 20l10 60z" fill="#ffd56b" {...s} />
      <circle cx="70" cy="58" r="7" fill="#f5b942" {...s} strokeWidth={2.4} />
      <circle cx="92" cy="66" r="4" fill="#f5b942" {...s} strokeWidth={2.4} />
      <circle cx="48" cy="72" r="4" fill="#f5b942" {...s} strokeWidth={2.4} />
      <text x="8" y="22" fontFamily="Caveat, cursive" fontSize="18" fill={INK}>source: trust me</text>
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 90 120" fill="none">
      <path d="M45 8c18 16 22 44 14 70H31C23 52 27 24 45 8z" fill="#fff" {...s} />
      <circle cx="45" cy="42" r="9" fill="#a8d8e8" {...s} />
      <path d="M31 66L16 86l18-4M59 66l15 20-18-4" fill="#f65d63" {...s} />
      <path d="M36 82c0 12 9 22 9 22s9-10 9-22" fill="#ffb347" {...s} />
    </svg>
  ),
  robot: (
    <svg viewBox="0 0 100 110" fill="none">
      <path d="M50 8v12" {...s} /><circle cx="50" cy="8" r="4" fill="#f65d63" {...s} />
      <rect x="22" y="20" width="56" height="40" rx="10" fill="#c9d6ea" {...s} />
      <circle cx="38" cy="40" r="5" fill={INK} /><circle cx="62" cy="40" r="5" fill={INK} />
      <path d="M42 50c5 4 11 4 16 0" {...s} />
      <rect x="28" y="64" width="44" height="30" rx="6" fill="#3b5bdb" {...s} />
      <text x="34" y="85" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="14" fill="#fff">987</text>
      <circle cx="34" cy="100" r="6" fill="#fde047" {...s} /><circle cx="66" cy="100" r="6" fill="#fde047" {...s} />
    </svg>
  ),
  teacup: (
    <svg viewBox="0 0 110 90" fill="none">
      <path d="M18 34h62v14c0 18-14 30-31 30S18 66 18 48z" fill="#fff" {...s} />
      <path d="M80 40c14-2 16 18 0 20" {...s} />
      <path d="M38 22c-4-6 4-8 0-14M52 22c-4-6 4-8 0-14" {...s} strokeWidth={2.6} />
      <path d="M44 52c0-5 8-5 8 0 0-5 8-5 8 0 0 6-8 10-8 10s-8-4-8-10z" fill="#ff8fa3" {...s} strokeWidth={2.2} />
    </svg>
  ),
  controller: (
    <svg viewBox="0 0 120 80" fill="none">
      <path d="M30 18h60c16 0 24 18 24 34 0 14-14 18-22 8l-8-10H36l-8 10c-8 10-22 6-22-8 0-16 8-34 24-34z" fill="#caffbf" {...s} />
      <path d="M32 32v16M24 40h16" {...s} />
      <circle cx="84" cy="34" r="4" fill="#f65d63" {...s} strokeWidth={2.2} /><circle cx="94" cy="44" r="4" fill="#ffd56b" {...s} strokeWidth={2.2} />
    </svg>
  ),
  house: (
    <svg viewBox="0 0 100 100" fill="none">
      <path d="M14 46L50 14l36 32" fill="#f65d63" {...s} />
      <path d="M22 44v40h56V44" fill="#f3dcb5" {...s} />
      <path d="M42 84V62h16v22" fill="#b98a62" {...s} />
      <rect x="28" y="52" width="10" height="10" fill="#a8d8e8" {...s} strokeWidth={2.4} />
      <path d="M66 22v12" {...s} /><path d="M62 16c2-4 6-4 8 0" {...s} strokeWidth={2.2} />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 80 80" fill="none">
      <path d="M40 6l9 22 24 2-18 16 6 24-21-13-21 13 6-24L7 30l24-2z" fill="#fde9a2" {...s} />
      <path d="M33 38c2 2 4 2 6 0M43 38c2 2 4 2 6 0" {...s} strokeWidth={2.4} />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 80 72" fill="none">
      <path d="M40 66S8 46 8 24C8 12 18 6 27 6c6 0 11 4 13 9 2-5 7-9 13-9 9 0 19 6 19 18 0 22-32 42-32 42z" fill="#ffb3c6" {...s} />
    </svg>
  ),
  bulb: (
    <svg viewBox="0 0 80 100" fill="none">
      <path d="M40 8a26 26 0 0 0-14 48c4 3 5 8 5 12h18c0-4 1-9 5-12A26 26 0 0 0 40 8z" fill="#fde9a2" {...s} />
      <path d="M31 76h18M33 86h14" {...s} />
      <path d="M8 20l8 5M72 20l-8 5M40 0v-2" {...s} strokeWidth={2.4} />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 120 70" fill="none">
      <path d="M8 14c30 0 60 10 78 36" {...s} />
      <path d="M72 50l14 2 2-14" {...s} />
    </svg>
  ),
  swirl: (
    <svg viewBox="0 0 80 80" fill="none">
      <path d="M40 40c0-6 10-6 10 0 0 10-20 10-20 0 0-14 30-14 30 0 0 18-40 18-40 0 0-22 50-22 50 0" {...s} strokeWidth={2.6} />
    </svg>
  ),
} as const
export type DoodleName = keyof typeof DOODLES

export function Doodle({ name, className = '', style, label }: { name: DoodleName; className?: string; style?: CSSProperties; label?: string }) {
  return (
    <span className={`doodle ${className}`} style={style} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {DOODLES[name]}
    </span>
  )
}

/* Margin doodles + handwritten scribbles scattered down the sides of a project page (wide screens only). */
export function ScrapMargins({ doodles, notes }: { doodles: DoodleName[]; notes: string[] }) {
  const spots = [
    { side: 'left', top: '6%', rot: -10 }, { side: 'right', top: '14%', rot: 8 }, { side: 'left', top: '30%', rot: 6 },
    { side: 'right', top: '42%', rot: -7 }, { side: 'left', top: '56%', rot: -4 }, { side: 'right', top: '70%', rot: 10 },
    { side: 'left', top: '82%', rot: 9 }, { side: 'right', top: '92%', rot: -6 },
  ]
  // alternate doodle, note, doodle, note...
  const mixed: ({ d: DoodleName } | { n: string })[] = []
  for (let i = 0; i < Math.max(doodles.length, notes.length); i++) {
    if (doodles[i]) mixed.push({ d: doodles[i] })
    if (notes[i]) mixed.push({ n: notes[i] })
  }
  return (
    <div className="scrap-margins" aria-hidden="true">
      {mixed.slice(0, spots.length).map((it, i) => {
        const sp = spots[i]
        const style = { top: sp.top, [sp.side]: '0', rotate: `${sp.rot}deg` } as CSSProperties
        return 'd' in it
          ? <Doodle key={i} name={it.d} className="margin-doodle" style={style} />
          : <p key={i} className="margin-note" style={style}>{it.n}</p>
      })}
    </div>
  )
}
