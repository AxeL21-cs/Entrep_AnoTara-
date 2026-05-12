import type { CrowdLevel } from '../types'

export function crowdColor(level: CrowdLevel) {
  return {
    Low: '#10b981',
    Moderate: '#eab308',
    High: '#f97316',
    'Very High': '#ef4444',
  }[level]
}
