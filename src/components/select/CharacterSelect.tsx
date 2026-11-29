import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { lockedSlots, projects } from '../../content'
import FighterTile from './FighterTile'
import PreviewPanel, { isLocked, type Slot } from './PreviewPanel'
import ReadySplash from './ReadySplash'
import FighterInfo from './FighterInfo'

const SPLASH_MS = 520

export default function CharacterSelect({ onToggleList }: { onToggleList: () => void }) {
  const rows = useMemo(() => [
    { label: 'Hardware', slots: projects.filter((p) => p.team === 'hardware') as Slot[] },
    { label: 'Software', slots: projects.filter((p) => p.team === 'software') as Slot[] },
    { label: 'Locked', slots: lockedSlots as Slot[] },
  ], [])
  const start = Math.max(0, rows[0].slots.findIndex((s) => s.id === 'frc'))
  const [pos, setPos] = useState({ r: 0, c: start })
  const [ready, setReady] = useState<Slot | null>(null)
  const [lockedMsg, setLockedMsg] = useState(false)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const keyNav = useRef(false)

  const current = rows[pos.r].slots[pos.c]

  useEffect(() => {
    if (keyNav.current) refs.current[current.id]?.focus()
    keyNav.current = false
    setLockedMsg(false)
  }, [current.id])

  const select = (slot: Slot) => {
    if (isLocked(slot)) { setLockedMsg(true); return }
    if (reduce) { navigate(`/project/${slot.id}`); return }
    setReady(slot)
    window.setTimeout(() => navigate(`/project/${slot.id}`), SPLASH_MS)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    let { r, c } = pos
    switch (e.key) {
      case 'ArrowRight': c = (c + 1) % rows[r].slots.length; break
      case 'ArrowLeft': c = (c - 1 + rows[r].slots.length) % rows[r].slots.length; break
      case 'ArrowDown': r = (r + 1) % rows.length; c = Math.min(c, rows[r].slots.length - 1); break
      case 'ArrowUp': r = (r - 1 + rows.length) % rows.length; c = Math.min(c, rows[r].slots.length - 1); break
      case 'Home': c = 0; break
      case 'End': c = rows[r].slots.length - 1; break
      case 'l': case 'L': e.preventDefault(); onToggleList(); return
      default: return
    }
    e.preventDefault()
    keyNav.current = true
    setPos({ r, c })
  }

  return (
    <div className="css-screen frame-wood">
      <div className="screen-bar">
        <h2 className="screen-title">Select Your Build</h2>
      </div>
      <div className="screen-body">
        <div className="left-col">
          <PreviewPanel slot={current} />
          <div className="info-wrap"><FighterInfo slot={current} onSelect={() => select(current)} /></div>
        </div>
        <div className="board-wrap">
          <div className="board" style={{ ['--cols' as string]: Math.max(...rows.map((r) => r.slots.length)) }} role="listbox" aria-label="Choose a project" onKeyDown={onKeyDown}>
            {rows.map((row, r) => (
              <div className={`board-row board-row-${row.label.toLowerCase()}`} role="group" aria-label={row.label} key={row.label}>
                <span className="board-label" aria-hidden="true">{row.label}</span>
                <div className="board-tiles">
                  {row.slots.map((slot, c) => (
                    <FighterTile
                      key={slot.id}
                      ref={(el) => { refs.current[slot.id] = el }}
                      slot={slot}
                      active={r === pos.r && c === pos.c}
                      onHover={() => setPos({ r, c })}
                      onActivate={() => {
                        // On touch, the first tap previews and the second tap selects.
                        if (r === pos.r && c === pos.c) select(slot)
                        else setPos({ r, c })
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          {lockedMsg && <p className="locked-msg" role="status">Still locked. Coming soon!</p>}
        </div>
      </div>
      <div className="hintbar" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> Move</span>
        <span><kbd>Enter</kbd> Select</span>
        <span><kbd>L</kbd> List view</span>
      </div>
      <AnimatePresence>
        {ready && !isLocked(ready) && <ReadySplash color={ready.color} name={ready.name} />}
      </AnimatePresence>
    </div>
  )
}
