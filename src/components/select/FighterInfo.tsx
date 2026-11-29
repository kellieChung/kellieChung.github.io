import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import StatusBadge from '../StatusBadge'
import TeamBadge from '../TeamBadge'
import StatBars from './StatBars'
import { isLocked, type Slot } from './PreviewPanel'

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
          <div className="stage-info frame-cream">
            {locked ? (
              <p className="locked-copy">A new fighter is still in the workshop.</p>
            ) : (
              <>
                <div className="badges"><TeamBadge team={slot.team} /> <StatusBadge status={slot.status} /></div>
                <p className="preview-tagline">{slot.tagline}</p>
                <p className="special"><span>Special Move</span> {slot.specialMove}</p>
                <StatBars stats={slot.stats} color={slot.color} />
                <button className="btn btn-primary btn-select" onClick={onSelect}>Select ▶</button>
              </>
            )}
          </div>
      </motion.div>
    </AnimatePresence>
  )
}
