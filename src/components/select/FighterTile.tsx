import { forwardRef } from 'react'
import type { Slot } from './PreviewPanel'
import { isLocked } from './PreviewPanel'
import Portrait from './Portrait'
import PlaceholderPortrait from './PlaceholderPortrait'

interface Props {
  slot: Slot
  active: boolean
  onHover: () => void
  onActivate: () => void
}

const FighterTile = forwardRef<HTMLButtonElement, Props>(({ slot, active, onHover, onActivate }, ref) => {
  const locked = isLocked(slot)
  return (
    <button
      ref={ref}
      type="button"
      role="option"
      aria-selected={active}
      aria-disabled={locked || undefined}
      aria-label={locked ? 'Locked fighter: coming soon' : `${slot.name}, ${slot.title}`}
      tabIndex={active ? 0 : -1}
      className={`tile${active ? ' active' : ''}${locked ? ' locked' : ''}`}
      style={{ ['--accent' as string]: locked ? '#a89c9c' : slot.color }}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onActivate}
    >
      <span className="tile-art" aria-hidden="true">
        {locked
          ? <PlaceholderPortrait color="#a89c9c" initial="?" locked label="" crop="face" />
          : <Portrait p={slot} crop="face" />}
      </span>
      <span className="tile-name" aria-hidden="true">{locked ? '???' : slot.shortName ?? slot.name}</span>
      {active && <img className="p1-pointer" src="/ui/pointer-big.png" alt="" aria-hidden="true" />}
    </button>
  )
})

export default FighterTile
