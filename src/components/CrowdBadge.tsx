import type { CrowdLevel } from '../types'
import { crowdHint } from '../utils/recommendations'

const badgeClasses: Record<CrowdLevel, string> = {
  Low: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Moderate: 'bg-yellow-50 text-yellow-800 ring-yellow-200',
  High: 'bg-orange-50 text-orange-700 ring-orange-200',
  'Very High': 'bg-red-50 text-red-700 ring-red-200',
}

const dotClasses: Record<CrowdLevel, string> = {
  Low: 'bg-emerald-500',
  Moderate: 'bg-yellow-500',
  High: 'bg-orange-500',
  'Very High': 'bg-red-500',
}

export function CrowdBadge({ level, compact = false }: { level: CrowdLevel; compact?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold ring-1 ${badgeClasses[level]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClasses[level]}`} />
      {compact ? level : `${level} · ${crowdHint(level)}`}
    </span>
  )
}
