import { forwardRef } from 'react'
import type { Slot } from './PreviewPanel'
import { isLocked } from './PreviewPanel'
import Portrait from './Portrait'
import PlaceholderPortrait from './PlaceholderPortrait'

interface Props {
  slot: Slot
  active: boolean
  tilt: number
  onHover: () => void
  onActivate: () => void
}

const FighterTile = forwardRef<HTMLButtonElement, Props>(({ slot, active, tilt, onHover, onActivate }, ref) => {
  const locked = isLocked(slot)
  const name = locked ? 'Locked: Coming Soon' : slot.name
  return (
    <button
      ref={ref}
      type="button"
      role="option"
      aria-selected={active}
      aria-disabled={locked || undefined}
      tabIndex={active ? 0 : -1}
      className={`tile${active ? ' active' : ''}${locked ? ' locked' : ''}`}
      style={{ ['--accent' as string]: locked ? '#a89c9c' : slot.color, ['--tilt' as string]: `${tilt}deg` }}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onActivate}
    >
      {active && <img className="p1-pointer" src="/ui/pointer-big.png" alt="" aria-hidden="true" />}
      <span className="tile-art" aria-hidden="true">
        {locked ? <PlaceholderPortrait color="#a89c9c" initial="?" locked label="" /> : <Portrait p={slot} />}
      </span>
      <span className="tile-name">{locked ? '???' : slot.name}</span>
      <span className="sr-only">{name}</span>
    </button>
  )
})

export default FighterTile
