import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { LockedSlot, Project } from '../../content/types'
import Portrait from './Portrait'
import PlaceholderPortrait from './PlaceholderPortrait'

export type Slot = Project | LockedSlot
export const isLocked = (s: Slot): s is LockedSlot => 'locked' in s

/** The big "stage" showcase on the left of the select screen. */
export default function PreviewPanel({ slot }: { slot: Slot }) {
  const reduce = useReducedMotion()
  const locked = isLocked(slot)
  const color = locked ? '#cfc6c6' : slot.color
  return (
    <section className="stage" style={{ ['--accent' as string]: color }} aria-live="polite" aria-label="Fighter preview">
      <div className="sunburst" aria-hidden="true" />
      <AnimatePresence mode="wait">
        <motion.div
          key={slot.id}
          className="stage-inner"
          initial={reduce ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: 40 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <motion.div
            className="stage-portrait"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {locked
              ? <PlaceholderPortrait color="#8a7e7e" initial="?" locked label="Locked fighter" />
              : <Portrait p={slot} />}
          </motion.div>

          <div className="nameplate">
            <p className="np-title">{locked ? 'Coming Soon' : slot.title}</p>
            <h2 className="np-name">{locked ? '???' : slot.name}</h2>
          </div>

        </motion.div>
      </AnimatePresence>
    </section>
  )
}
