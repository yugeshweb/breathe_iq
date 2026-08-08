import type { AQICategory } from '@/types'

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

export function formatValue(value: number, decimals = 0) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(value)
}

export function getAqiCategory(aqi: number): AQICategory {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Poor'
  if (aqi <= 200) return 'Very Poor'
  return 'Hazardous'
}

export function getAqiTone(aqi: number) {
  if (aqi <= 50) return 'from-emerald-500 to-green-500'
  if (aqi <= 100) return 'from-yellow-400 to-amber-500'
  if (aqi <= 150) return 'from-orange-400 to-orange-600'
  if (aqi <= 200) return 'from-red-400 to-red-600'
  return 'from-violet-500 to-fuchsia-600'
}

export function getAqiLabel(aqi: number) {
  return `${aqi} AQI • ${getAqiCategory(aqi)}`
}

export function percentChange(before: number, after: number) {
  if (before === 0) return 0
  return Math.max(0, ((before - after) / before) * 100)
}
