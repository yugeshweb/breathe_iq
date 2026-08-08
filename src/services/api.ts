import axios from 'axios'
import { createSnapshot, getAnalyticsSeries, getHistoryEvents, getSummaryMetrics } from '@/data/mock'
import { useDeviceStore } from '@/store/deviceStore'
import type { DeviceSnapshot, TimeRange } from '@/types'

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 8000,
})

function mockDelay<T>(value: T, delay = 220) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), delay)
  })
}

export function getLiveData(): DeviceSnapshot {
  const state = useDeviceStore.getState()
  return createSnapshot({
    now: new Date(),
    spraying: state.spraying,
    connected: state.connected,
    mode: state.mode,
    sprayCount: state.sprayCount,
    lastSprayAt: state.lastSprayAt,
    bootAt: state.bootAt,
    threshold: state.aqiThreshold,
    duration: state.sprayDurationSeconds,
    intensity: state.sprayIntensity,
  })
}

export function fetchDashboardSnapshot() {
  return mockDelay(getLiveData())
}

export function fetchAnalyticsSeries(range: TimeRange) {
  return mockDelay(getAnalyticsSeries(range))
}

export function fetchHistoryEvents() {
  return mockDelay(getHistoryEvents())
}

export function fetchSummaryMetrics() {
  return mockDelay(getSummaryMetrics())
}

export function connectDevice() {
  useDeviceStore.getState().setConnected(true)
  return mockDelay({ status: 'connected' as const })
}

export function disconnectDevice() {
  useDeviceStore.getState().setConnected(false)
  return mockDelay({ status: 'disconnected' as const })
}

export function sprayNow() {
  const state = useDeviceStore.getState()
  state.setSpraying(true)
  state.incrementSprayCount()
  const timestamp = new Date().toISOString()
  state.setLastSprayAt(timestamp)
  state.addNotification({
    id: `spray-${Date.now()}`,
    title: 'Automatic spray activated',
    message: 'Bioenzyme aerosol is actively reducing indoor particulates.',
    timestamp: 'Just now',
    tone: 'success',
  })
  window.setTimeout(() => state.setSpraying(false), Math.max(2500, state.sprayDurationSeconds * 1000))
  return mockDelay({ status: 'spraying' as const, timestamp })
}

export function stopSpray() {
  useDeviceStore.getState().setSpraying(false)
  return mockDelay({ status: 'stopped' as const })
}

export function setAutoMode() {
  useDeviceStore.getState().setMode('auto')
  return mockDelay({ mode: 'auto' as const })
}

export function setManualMode() {
  useDeviceStore.getState().setMode('manual')
  return mockDelay({ mode: 'manual' as const })
}

export function setAQIThreshold(value: number) {
  useDeviceStore.getState().setAQIThreshold(value)
  return mockDelay({ threshold: value })
}

export function setSprayInterval(value: number) {
  useDeviceStore.getState().setSprayIntervalMinutes(value)
  return mockDelay({ interval: value })
}

export function subscribeAQI(callback: (value: number) => void) {
  callback(getLiveData().indoorAQI)
  const timer = window.setInterval(() => callback(getLiveData().indoorAQI), 3000)
  return () => window.clearInterval(timer)
}

export function subscribeTemperature(callback: (value: number) => void) {
  callback(getLiveData().temperature)
  const timer = window.setInterval(() => callback(getLiveData().temperature), 3000)
  return () => window.clearInterval(timer)
}

export function subscribeHumidity(callback: (value: number) => void) {
  callback(getLiveData().humidity)
  const timer = window.setInterval(() => callback(getLiveData().humidity), 3000)
  return () => window.clearInterval(timer)
}

export function subscribeStatus(callback: (value: DeviceSnapshot['deviceStatus']) => void) {
  callback(getLiveData().deviceStatus)
  const timer = window.setInterval(() => callback(getLiveData().deviceStatus), 3000)
  return () => window.clearInterval(timer)
}

export function receiveAlerts(callback: (value: string) => void) {
  callback('AQI exceeded threshold. Automatic spray initiated.')
  const timer = window.setInterval(() => {
    const snapshot = getLiveData()
    if (snapshot.tankLevel < 20) {
      callback('Bioenzyme tank below 20%. Please refill soon.')
    }
    if (snapshot.deviceStatus === 'offline') {
      callback('ESP32 disconnected. Attempting reconnect.')
    }
  }, 12000)
  return () => window.clearInterval(timer)
}
