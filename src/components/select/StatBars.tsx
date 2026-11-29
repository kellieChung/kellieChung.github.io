import { motion, useReducedMotion } from 'framer-motion'
import type { Stats } from '../../content/types'

const labels: [keyof Stats, string][] = [
  ['hardware', 'Hardware'], ['software', 'Software'], ['aiCv', 'AI / CV'],
  ['realWorldData', 'Real-World Data'], ['difficulty', 'Difficulty'],
]

export default function StatBars({ stats, color }: { stats: Stats; color: string }) {
  const reduce = useReducedMotion()
  return (
    <dl className="stats">
      {labels.map(([k, label]) => (
        <div className="stat" key={k}>
          <dt>{label}</dt>
          <dd>
            <span className="bar" role="img" aria-label={`${stats[k]} of 5`}>
              <motion.span
                className="fill"
                style={{ background: color }}
                initial={{ width: reduce ? `${stats[k] * 20}%` : 0 }}
                animate={{ width: `${stats[k] * 20}%` }}
                transition={{ duration: reduce ? 0 : 0.45, ease: 'easeOut' }}
              />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
