import type { Project } from '../../content/types'
import PlaceholderPortrait, { isPlaceholder } from './PlaceholderPortrait'

export default function Portrait({ p }: { p: Project }) {
  const label = `${p.name}, ${p.title}`
  return isPlaceholder(p.portrait)
    ? <PlaceholderPortrait color={p.color} initial={p.name[0]} label={`${label} (placeholder portrait)`} />
    : <img src={p.portrait} alt={label} className="portrait-img" />
}
