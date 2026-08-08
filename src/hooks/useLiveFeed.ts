import { useEffect } from 'react'
import { fetchDashboardSnapshot, receiveAlerts, subscribeAQI, subscribeHumidity, subscribeStatus, subscribeTemperature } from '@/services/api'
import { useDeviceStore } from '@/store/deviceStore'

export function useLiveFeed() {
  const setLiveSnapshot = useDeviceStore((state) => state.setLiveSnapshot)
  const pushAlert = useDeviceStore((state) => state.pushAlert)
  const addNotification = useDeviceStore((state) => state.addNotification)
  const threshold = useDeviceStore((state) => state.aqiThreshold)
  const connected = useDeviceStore((state) => state.connected)
  const setConnected = useDeviceStore((state) => state.setConnected)

  useEffect(() => {
    let mounted = true

    const sync = async () => {
      const snapshot = await fetchDashboardSnapshot()
      if (!mounted) return
      setLiveSnapshot(snapshot)
      setConnected(snapshot.deviceStatus === 'online')

      if (snapshot.indoorAQI > threshold) {
        pushAlert({
          id: `aqi-${snapshot.timestamp}`,
          title: 'Indoor AQI exceeded threshold',
          priority: 'High',
          timestamp: 'Just now',
          recommendedAction: 'Automatic spray has been triggered to recover the air quality.',
          kind: 'aqi',
        })
      }

      if (snapshot.tankLevel < 20) {
        pushAlert({
          id: `tank-${snapshot.timestamp}`,
          title: 'Bioenzyme tank below 20%',
          priority: 'Medium',
          timestamp: 'Just now',
          recommendedAction: 'Refill the tank to keep automatic spray cycles uninterrupted.',
          kind: 'tank',
        })
      }

      if (snapshot.deviceStatus === 'offline' && connected) {
        addNotification({
          id: `offline-${snapshot.timestamp}`,
          title: 'ESP32 disconnected',
          message: 'The humidifier stopped reporting telemetry.',
          timestamp: 'Just now',
          tone: 'danger',
        })
      }
    }

    sync()
    const timer = window.setInterval(sync, 4000)

    const unsubscribeAQI = subscribeAQI(() => undefined)
    const unsubscribeTemperature = subscribeTemperature(() => undefined)
    const unsubscribeHumidity = subscribeHumidity(() => undefined)
    const unsubscribeStatus = subscribeStatus(() => undefined)
    const unsubscribeAlerts = receiveAlerts((message) => {
      if (mounted) {
        addNotification({
          id: `notice-${Date.now()}`,
          title: 'Realtime alert',
          message,
          timestamp: 'Just now',
          tone: 'info',
        })
      }
    })

    return () => {
      mounted = false
      window.clearInterval(timer)
      unsubscribeAQI()
      unsubscribeTemperature()
      unsubscribeHumidity()
      unsubscribeStatus()
      unsubscribeAlerts()
    }
  }, [addNotification, connected, pushAlert, setConnected, setLiveSnapshot, threshold])
}
