// Original placeholder chibi: round head + body blob, ink outline. Replaced by real art later.
export default function PlaceholderPortrait({ color, initial, locked = false, label, crop = 'full' }: {
  color: string; initial: string; locked?: boolean; label: string; crop?: 'full' | 'face'
}) {
  const fill = locked ? '#8a7e7e' : color
  return (
    <svg viewBox={crop === 'face' ? '8 6 104 104' : '0 0 120 150'} role="img" aria-label={label} className="portrait-svg">
      <path d="M18 146c0-30 18-50 42-50s42 20 42 50z" fill={fill} stroke="#97513e" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="60" cy="56" r="44" fill={fill} stroke="#97513e" strokeWidth="5" />
      {locked ? (
        <text x="60" y="70" textAnchor="middle" fontSize="38" fontWeight="900" fill="#fffaf3">?</text>
      ) : (
        <>
          <circle cx="45" cy="58" r="5" fill="#97513e" />
          <circle cx="75" cy="58" r="5" fill="#97513e" />
          <ellipse cx="36" cy="72" rx="7" ry="4" fill="#ff8fab" opacity=".7" />
          <ellipse cx="84" cy="72" rx="7" ry="4" fill="#ff8fab" opacity=".7" />
          <path d="M53 74q7 6 14 0" fill="none" stroke="#97513e" strokeWidth="3.5" strokeLinecap="round" />
          <text x="60" y="136" textAnchor="middle" fontSize="22" fontWeight="900" fill="#97513e">{initial}</text>
        </>
      )}
    </svg>
  )
}

export const isPlaceholder = (src: string) => src.endsWith('placeholder.svg')
