import type { Project } from '../../content/types'
import PlaceholderPortrait, { isPlaceholder } from './PlaceholderPortrait'

export default function Portrait({ p, crop = 'full' }: { p: Project; crop?: 'full' | 'face' }) {
  const label = `${p.name}, ${p.title}`
  return isPlaceholder(p.portrait)
    ? <PlaceholderPortrait color={p.color} initial={p.name[0]} label={`${label} (placeholder portrait)`} crop={crop} />
    : <img src={p.portrait} alt={`${label}: cover art`} className={`portrait-img${crop === 'face' ? ' face-crop' : ''}`} />
}
