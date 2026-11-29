import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { LockedSlot, Project } from '../../content/types'
import StatusBadge from '../StatusBadge'
import TeamBadge from '../TeamBadge'
import Portrait from './Portrait'
import PlaceholderPortrait from './PlaceholderPortrait'
import StatBars from './StatBars'

export type Slot = Project | LockedSlot
export const isLocked = (s: Slot): s is LockedSlot => 'locked' in s

export default function PreviewPanel({ slot, onSelect }: { slot: Slot; onSelect: () => void }) {
  const reduce = useReducedMotion()
  const color = isLocked(slot) ? '#d9d6e0' : slot.color
  return (
    <section className="preview frame-card" style={{ ['--accent' as string]: color }} aria-live="polite" aria-label="Fighter preview">
      <AnimatePresence mode="wait">
        <motion.div
          key={slot.id}
          className="preview-inner"
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -24 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="preview-portrait"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {isLocked(slot)
              ? <PlaceholderPortrait color="#a89c9c" initial="?" locked label="Locked fighter" />
              : <Portrait p={slot} />}
          </motion.div>
          <div className="preview-info">
            {isLocked(slot) ? (
              <>
                <h2 className="preview-name">???</h2>
                <p className="preview-title">Coming Soon</p>
                <p>A new fighter is still in the workshop.</p>
              </>
            ) : (
              <>
                <p className="preview-title">{slot.title}</p>
                <h2 className="preview-name">{slot.name}</h2>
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
    </section>
  )
}
