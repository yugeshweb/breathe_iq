import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DeviceAlert, DeviceMode, DeviceSnapshot, NotificationItem, SprayIntensity, ThemeMode, TimeRange } from '@/types'
import { getDeviceAlertsSeed } from '@/data/mock'

interface DeviceStore {
  deviceName: string
  timezone: string
  notificationsEnabled: boolean
  cloudSync: boolean
  outdoorAqiApiEnabled: boolean
  darkMode: boolean
  mode: DeviceMode
  connected: boolean
  spraying: boolean
  sidebarCollapsed: boolean
  aqiThreshold: number
  sprayIntervalMinutes: number
  sprayDurationSeconds: number
  sprayIntensity: SprayIntensity
  activeRange: TimeRange
  bootAt: string
  lastSprayAt: string
  sprayCount: number
  liveSnapshot: DeviceSnapshot | null
  alerts: DeviceAlert[]
  notifications: NotificationItem[]
  setDeviceName: (value: string) => void
  setTimezone: (value: string) => void
  setNotificationsEnabled: (value: boolean) => void
  setCloudSync: (value: boolean) => void
  setOutdoorAqiApiEnabled: (value: boolean) => void
  setDarkMode: (value: boolean) => void
  toggleDarkMode: () => void
  setMode: (value: DeviceMode) => void
  setConnected: (value: boolean) => void
  setSpraying: (value: boolean) => void
  setSidebarCollapsed: (value: boolean) => void
  setAQIThreshold: (value: number) => void
  setSprayIntervalMinutes: (value: number) => void
  setSprayDurationSeconds: (value: number) => void
  setSprayIntensity: (value: SprayIntensity) => void
  setActiveRange: (value: TimeRange) => void
  incrementSprayCount: () => void
  setLastSprayAt: (value: string) => void
  setLiveSnapshot: (value: DeviceSnapshot) => void
  pushAlert: (value: DeviceAlert) => void
  removeAlert: (id: string) => void
  addNotification: (value: NotificationItem) => void
  clearNotifications: () => void
}

const initialAlerts = getDeviceAlertsSeed()

export const useDeviceStore = create<DeviceStore>()(
  persist(
    (set, get) => ({
      deviceName: 'BreatheIQ Living Room',
      timezone: 'Asia/Kolkata',
      notificationsEnabled: true,
      cloudSync: true,
      outdoorAqiApiEnabled: true,
      darkMode: false,
      mode: 'auto',
      connected: true,
      spraying: false,
      sidebarCollapsed: false,
      aqiThreshold: 120,
      sprayIntervalMinutes: 120,
      sprayDurationSeconds: 8,
      sprayIntensity: 'Medium',
      activeRange: '24h',
      bootAt: new Date('2026-08-07T07:15:00').toISOString(),
      lastSprayAt: new Date('2026-08-07T11:18:22').toISOString(),
      sprayCount: 14,
      liveSnapshot: null,
      alerts: initialAlerts,
      notifications: [
        {
          id: 'n1',
          title: 'AQI exceeded threshold',
          message: 'Automatic spray initiated from the ESP32 control loop.',
          timestamp: '2 min ago',
          tone: 'warning',
        },
        {
          id: 'n2',
          title: 'Tank below optimal fill',
          message: 'Bioenzyme reserve is approaching the 20% mark.',
          timestamp: '18 min ago',
          tone: 'danger',
        },
      ],
      setDeviceName: (value) => set({ deviceName: value }),
      setTimezone: (value) => set({ timezone: value }),
      setNotificationsEnabled: (value) => set({ notificationsEnabled: value }),
      setCloudSync: (value) => set({ cloudSync: value }),
      setOutdoorAqiApiEnabled: (value) => set({ outdoorAqiApiEnabled: value }),
      setDarkMode: (value) => set({ darkMode: value }),
      toggleDarkMode: () => set({ darkMode: !get().darkMode }),
      setMode: (value) => set({ mode: value }),
      setConnected: (value) => set({ connected: value }),
      setSpraying: (value) => set({ spraying: value }),
      setSidebarCollapsed: (value) => set({ sidebarCollapsed: value }),
      setAQIThreshold: (value) => set({ aqiThreshold: value }),
      setSprayIntervalMinutes: (value) => set({ sprayIntervalMinutes: value }),
      setSprayDurationSeconds: (value) => set({ sprayDurationSeconds: value }),
      setSprayIntensity: (value) => set({ sprayIntensity: value }),
      setActiveRange: (value) => set({ activeRange: value }),
      incrementSprayCount: () => set({ sprayCount: get().sprayCount + 1 }),
      setLastSprayAt: (value) => set({ lastSprayAt: value }),
      setLiveSnapshot: (value) => set({ liveSnapshot: value }),
      pushAlert: (value) =>
        set({
          alerts: [value, ...get().alerts.filter((item) => item.id !== value.id)].slice(0, 8),
        }),
      removeAlert: (id) => set({ alerts: get().alerts.filter((item) => item.id !== id) }),
      addNotification: (value) =>
        set({
          notifications: [value, ...get().notifications].slice(0, 6),
        }),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'breatheiq-store',
      partialize: (state) => ({
        deviceName: state.deviceName,
        timezone: state.timezone,
        notificationsEnabled: state.notificationsEnabled,
        cloudSync: state.cloudSync,
        outdoorAqiApiEnabled: state.outdoorAqiApiEnabled,
        darkMode: state.darkMode,
        mode: state.mode,
        aqiThreshold: state.aqiThreshold,
        sprayIntervalMinutes: state.sprayIntervalMinutes,
        sprayDurationSeconds: state.sprayDurationSeconds,
        sprayIntensity: state.sprayIntensity,
        activeRange: state.activeRange,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
      version: 1,
    },
  ),
)

export function useThemeMode(): ThemeMode {
  return useDeviceStore((state) => (state.darkMode ? 'dark' : 'light'))
}
