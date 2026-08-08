export type AQICategory = 'Good' | 'Moderate' | 'Poor' | 'Very Poor' | 'Hazardous'
export type DeviceMode = 'auto' | 'manual'
export type SprayIntensity = 'Low' | 'Medium' | 'High'
export type TimeRange = '1h' | '24h' | 'week' | 'month'
export type ThemeMode = 'light' | 'dark'

export interface DeviceSnapshot {
  timestamp: string
  indoorAQI: number
  outdoorAQI: number
  temperature: number
  humidity: number
  pm25: number
  pm10: number
  co2: number
  voc: number
  nox: number
  sox: number
  tankLevel: number
  deviceStatus: 'online' | 'offline' | 'maintenance'
  spraying: boolean
  wifiStrength: number
  lastSpray: string
  power: 'On' | 'Off'
  pumpStatus: 'Idle' | 'Running'
  nozzleHealth: 'Excellent' | 'Good' | 'Needs Cleaning'
  runningTime: string
  firmwareVersion: string
  deviceTemperature: number
  windSpeed: number
  weather: string
  city: string
  airImprovedBy: number
  cleanAirDelta: number
}

export interface DeviceAlert {
  id: string
  title: string
  priority: 'High' | 'Medium' | 'Low'
  timestamp: string
  recommendedAction: string
  kind: 'aqi' | 'tank' | 'connectivity' | 'humidity' | 'maintenance' | 'sensor'
}

export interface SprayEvent {
  id: string
  timestamp: string
  beforeAQI: number
  afterAQI: number
  reduction: number
  temperature: number
  humidity: number
  notes: string
}

export interface TrendPoint {
  label: string
  aqi: number
  temperature: number
  humidity: number
  pm25: number
  pm10: number
  voc: number
  nox: number
  sox: number
  co2: number
}

export interface NotificationItem {
  id: string
  title: string
  message: string
  timestamp: string
  tone: 'success' | 'warning' | 'danger' | 'info'
}

export interface LandingFeature {
  title: string
  description: string
  icon: string
}

export interface WorkflowStep {
  title: string
  detail: string
}

export interface SummaryMetric {
  label: string
  value: string
  trend: string
}
