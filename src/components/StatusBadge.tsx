import type { Status } from '../content/types'

const label: Record<Status, string> = { complete: 'Complete', 'in-progress': 'In progress', demo: 'Demo / in development' }

export default function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge badge-${status}`}>{label[status]}</span>
}
