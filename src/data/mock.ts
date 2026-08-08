import type {
  DeviceAlert,
  DeviceSnapshot,
  LandingFeature,
  SprayEvent,
  SummaryMetric,
  TimeRange,
  TrendPoint,
  WorkflowStep,
} from '@/types'
import { clamp, percentChange } from '@/utils/aqi'

const baseDate = new Date('2026-08-07T08:00:00')

export const landingFeatures: LandingFeature[] = [
  {
    title: 'Smart AQI Monitoring',
    description: 'Live indoor, outdoor, and device telemetry with premium visual feedback.',
    icon: 'spark',
  },
  {
    title: 'Plant-Based Purification',
    description: 'Bio-enzyme spray cycles activate automatically when the air needs intervention.',
    icon: 'leaf',
  },
  {
    title: 'Live IoT Control',
    description: 'Take direct action on ESP32 power, spray intensity, and automation rules.',
    icon: 'control',
  },
  {
    title: 'Cloud Connected',
    description: 'Architecture-ready for REST, MQTT, WebSockets, and future auth providers.',
    icon: 'cloud',
  },
  {
    title: 'Real-Time Analytics',
    description: 'Track purification efficiency, pollutant reduction, and long-term improvement.',
    icon: 'chart',
  },
  {
    title: 'Automatic Spray System',
    description: 'Threshold-driven mist cycles keep indoor air within a healthier operating range.',
    icon: 'mist',
  },
]

export const workflowSteps: WorkflowStep[] = [
  { title: 'Sensors', detail: 'Measure particulates, VOCs, CO2, temperature, humidity, and flow conditions.' },
  { title: 'ESP32', detail: 'Streams data, executes spray rules, and manages the smart humidifier locally.' },
  { title: 'Bioenzyme Spray', detail: 'Dispenses spider plant bioenzyme aerosol with calibrated mist intensity.' },
  { title: 'Cloud', detail: 'Syncs device state, analytics, alerts, and future account services.' },
  { title: 'Dashboard', detail: 'Turns device telemetry into a luxurious control surface for the operator.' },
  { title: 'User', detail: 'Reads the air, initiates interventions, and reviews performance history.' },
]

export const summaryMetrics: SummaryMetric[] = [
  { label: 'Today\'s Average AQI', value: '86', trend: '-18% vs yesterday' },
  { label: 'Highest AQI', value: '168', trend: '11:20 AM spike' },
  { label: 'Lowest AQI', value: '42', trend: 'After spray cycle' },
  { label: 'Total Spray Cycles', value: '14', trend: '+3 this week' },
  { label: 'Bioenzyme Used', value: '1.8 L', trend: '6 days remaining' },
  { label: 'Pollutants Removed', value: '42 g', trend: 'Estimated cumulative' },
  { label: 'Operating Time', value: '312 h', trend: '99.2% uptime' },
  { label: 'Energy Consumption', value: '1.4 kWh', trend: 'Low power profile' },
  { label: 'Weekly Improvement', value: '31%', trend: 'Healthier indoor trend' },
  { label: 'Monthly Improvement', value: '38%', trend: 'Long-range reduction' },
]

export const deviceAlertsSeed: DeviceAlert[] = [
  {
    id: 'alert-high-aqi',
    title: 'Indoor AQI exceeded threshold',
    priority: 'High',
    timestamp: '2 min ago',
    recommendedAction: 'Automatic spray initiated and air stabilization is in progress.',
    kind: 'aqi',
  },
  {
    id: 'alert-low-tank',
    title: 'Bioenzyme tank is below 20%',
    priority: 'Medium',
    timestamp: '18 min ago',
    recommendedAction: 'Refill reservoir within the next 24 hours.',
    kind: 'tank',
  },
  {
    id: 'alert-maintenance',
    title: 'Nozzle cleaning is due',
    priority: 'Low',
    timestamp: 'Yesterday',
    recommendedAction: 'Inspect nozzle aperture and clear residue buildup.',
    kind: 'maintenance',
  },
]

export const historyEvents: SprayEvent[] = Array.from({ length: 8 }, (_, index) => {
  const beforeAQI = 118 + index * 4
  const afterAQI = beforeAQI - (18 + (index % 3) * 4)
  return {
    id: `spray-${index + 1}`,
    timestamp: new Date(baseDate.getTime() - index * 1000 * 60 * 58).toISOString(),
    beforeAQI,
    afterAQI,
    reduction: Math.round(percentChange(beforeAQI, afterAQI)),
    temperature: 27 + (index % 4),
    humidity: 56 + (index % 5),
    notes: index % 2 === 0 ? 'Threshold-triggered spray with auto recovery.' : 'Manual spray during evening peak activity.',
  }
})

function buildTrendSeries(points: number, scale = 1) {
  return Array.from({ length: points }, (_, index) => {
    const phase = index / Math.max(1, points - 1)
    const wave = Math.sin(index / 2.7) * 12 * scale
    const aqi = clamp(Math.round(72 + wave + phase * 24), 32, 182)
    const temperature = clamp(Number((26.2 + Math.sin(index / 3.3) * 1.6 + phase * 0.8).toFixed(1)), 20, 34)
    const humidity = clamp(Number((54 + Math.cos(index / 2.2) * 7 + phase * 4).toFixed(1)), 38, 82)
    const pm25 = clamp(Math.round(24 + phase * 16 + Math.sin(index / 3) * 5), 6, 62)
    const pm10 = clamp(Math.round(36 + phase * 18 + Math.cos(index / 3.5) * 6), 10, 78)
    const voc = clamp(Math.round(90 + phase * 24 + Math.sin(index / 2.8) * 8), 40, 150)
    const nox = clamp(Math.round(18 + phase * 8 + Math.cos(index / 4) * 3), 4, 36)
    const sox = clamp(Math.round(8 + phase * 4 + Math.sin(index / 4.4) * 2), 1, 18)
    const co2 = clamp(Math.round(496 + phase * 52 + Math.sin(index / 4.8) * 18), 380, 680)

    return {
      label: index === points - 1 ? 'Now' : `${index}h`,
      aqi,
      temperature,
      humidity,
      pm25,
      pm10,
      voc,
      nox,
      sox,
      co2,
    } satisfies TrendPoint
  })
}

export function getAnalyticsSeries(range: TimeRange) {
  if (range === '1h') return buildTrendSeries(12, 0.65)
  if (range === '24h') return buildTrendSeries(24, 0.9)
  if (range === 'week') return buildTrendSeries(7, 1.05)
  return buildTrendSeries(30, 1.2)
}

export function getHistoryEvents() {
  return historyEvents
}

export function getSummaryMetrics() {
  return summaryMetrics
}

export function getLandingFeatures() {
  return landingFeatures
}

export function getWorkflowSteps() {
  return workflowSteps
}

export function getDeviceAlertsSeed() {
  return deviceAlertsSeed
}

export function createSnapshot(seed: {
  now: Date
  spraying: boolean
  connected: boolean
  mode: 'auto' | 'manual'
  sprayCount: number
  lastSprayAt: string
  bootAt: string
  threshold: number
  duration: number
  intensity: 'Low' | 'Medium' | 'High'
}) : DeviceSnapshot {
  const minutes = (seed.now.getTime() - new Date(seed.bootAt).getTime()) / 60000
  const phase = seed.now.getMinutes() + seed.now.getSeconds() / 60 + seed.now.getHours() * 1.3
  const sprayImpact = seed.spraying ? 28 : 0
  const intensityBonus = seed.intensity === 'High' ? 8 : seed.intensity === 'Medium' ? 4 : 0
  const outdoorAQI = clamp(Math.round(132 + Math.sin(phase / 4.2) * 24 + Math.cos(phase / 7) * 16), 80, 208)
  const indoorAQI = clamp(Math.round(outdoorAQI - (28 + Math.sin(phase / 3.3) * 10 + intensityBonus) - sprayImpact), 28, 176)
  const humidity = clamp(Number((56 + Math.cos(phase / 4.2) * 7 + (seed.spraying ? -2 : 0)).toFixed(1)), 38, 76)
  const temperature = clamp(Number((27.2 + Math.sin(phase / 5) * 1.4).toFixed(1)), 23, 33)
  const pm25 = clamp(Math.round(18 + (indoorAQI / 9) + Math.sin(phase / 2.4) * 4 - (seed.spraying ? 5 : 0)), 4, 74)
  const pm10 = clamp(Math.round(pm25 * 1.7 + 4), 8, 126)
  const voc = clamp(Math.round(84 + Math.sin(phase / 3) * 14 - (seed.spraying ? 10 : 0)), 36, 164)
  const nox = clamp(Math.round(19 + Math.cos(phase / 4.8) * 4 - (seed.spraying ? 2 : 0)), 5, 42)
  const sox = clamp(Math.round(7 + Math.sin(phase / 6) * 2), 1, 20)
  const co2 = clamp(Math.round(512 + Math.sin(phase / 5.4) * 38 - (seed.spraying ? 12 : 0)), 396, 692)
  const tankLevel = clamp(Math.round(82 - seed.sprayCount * 1.6 - minutes * 0.03), 6, 100)
  const wifiStrength = clamp(Math.round(95 - Math.abs(Math.sin(phase / 3)) * 7), 48, 100)
  const deviceTemperature = clamp(Number((36.6 + Math.sin(phase / 3.1) * 1.8 + (seed.spraying ? 0.8 : 0)).toFixed(1)), 29, 46)
  const cleanAirDelta = Math.max(0, outdoorAQI - indoorAQI)
  const airImprovedBy = Math.max(8, Math.round(((outdoorAQI - indoorAQI) / outdoorAQI) * 100))
  const bootSeconds = Math.max(0, Math.floor((seed.now.getTime() - new Date(seed.bootAt).getTime()) / 1000))
  const hours = Math.floor(bootSeconds / 3600)
  const minutesPart = Math.floor((bootSeconds % 3600) / 60)
  const runningTime = `${hours}h ${minutesPart}m`

  return {
    timestamp: seed.now.toISOString(),
    indoorAQI,
    outdoorAQI,
    temperature,
    humidity,
    pm25,
    pm10,
    co2,
    voc,
    nox,
    sox,
    tankLevel,
    deviceStatus: seed.connected ? 'online' : 'offline',
    spraying: seed.spraying,
    wifiStrength,
    lastSpray: seed.lastSprayAt,
    power: seed.connected ? 'On' : 'Off',
    pumpStatus: seed.spraying ? 'Running' : 'Idle',
    nozzleHealth: tankLevel > 24 ? 'Excellent' : tankLevel > 12 ? 'Good' : 'Needs Cleaning',
    runningTime,
    firmwareVersion: '1.4.2',
    deviceTemperature,
    windSpeed: clamp(Number((7.4 + Math.cos(phase / 6) * 1.4).toFixed(1)), 1, 22),
    weather: seed.connected ? 'Partly Cloudy' : 'Offline',
    city: 'Bengaluru',
    airImprovedBy,
    cleanAirDelta,
  }
}
