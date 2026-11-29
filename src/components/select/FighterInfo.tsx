import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import StatusBadge from '../StatusBadge'
import TeamBadge from '../TeamBadge'
import StatBars from './StatBars'
import { isLocked, type Slot } from './PreviewPanel'
import type { Stats } from '../../content/types'

const LOCKED_STATS: Stats = { hardware: 0, software: 0, aiCv: 0, realWorldData: 0, difficulty: 0 }

/** Info card for the highlighted fighter: tagline, special move, stats, Select. */
export default function FighterInfo({ slot, onSelect }: { slot: Slot; onSelect: () => void }) {
  const reduce = useReducedMotion()
  const locked = isLocked(slot)
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slot.id}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.15 }}
      >
          <div className={`stage-info frame-cream${locked ? ' is-locked' : ''}`}>
            {/* Same structure for every slot so the card never changes height. */}
            <div className="badges">
              {locked ? <span className="badge">Coming Soon</span> : <><TeamBadge team={slot.team} /> <StatusBadge status={slot.status} /></>}
            </div>
            <p className="preview-tagline">{locked ? 'A new fighter is still in the workshop.' : slot.tagline}</p>
            <p className="special"><span>Special Move</span> {locked ? '???' : slot.specialMove}</p>
            <StatBars stats={locked ? LOCKED_STATS : slot.stats} color={locked ? '#a89c9c' : slot.color} />
            <button className="btn btn-primary btn-select" onClick={onSelect} disabled={locked} aria-disabled={locked}>
              {locked ? 'Locked' : 'Select ▶'}
            </button>
          </div>
      </motion.div>
    </AnimatePresence>
  )
}
