// Decorative twinkling stars scattered over a stage. Fixed positions so layout is stable.
const SPOTS = [
  [8, 14, 1.1, 0], [86, 10, 1.4, .6], [16, 62, .8, 1.2], [92, 52, 1, 1.8], [72, 26, .7, .3],
  [28, 30, .6, 2.1], [64, 74, .9, .9], [6, 86, 1.2, 1.5], [50, 8, .8, 2.4], [80, 84, 1.3, .2],
  [38, 82, .6, 1.1], [94, 30, .7, 2.7],
] as const

export default function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {SPOTS.map(([x, y, s, d], i) => (
        <span key={i} className={i % 3 === 0 ? 'spk spk-dot' : 'spk'}
          style={{ left: `${x}%`, top: `${y}%`, ['--s' as string]: s, animationDelay: `${d}s` }} />
      ))}
    </div>
  )
}
