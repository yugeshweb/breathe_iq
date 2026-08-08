import { useDeviceStore } from '@/store/deviceStore'
import { GlassCard, SectionHeading, StatusPill } from '@/components/ui'

export function SettingsPage() {
  const deviceName = useDeviceStore((state) => state.deviceName)
  const timezone = useDeviceStore((state) => state.timezone)
  const notificationsEnabled = useDeviceStore((state) => state.notificationsEnabled)
  const cloudSync = useDeviceStore((state) => state.cloudSync)
  const outdoorAqiApiEnabled = useDeviceStore((state) => state.outdoorAqiApiEnabled)
  const darkMode = useDeviceStore((state) => state.darkMode)
  const threshold = useDeviceStore((state) => state.aqiThreshold)
  const setDeviceName = useDeviceStore((state) => state.setDeviceName)
  const setTimezone = useDeviceStore((state) => state.setTimezone)
  const setNotificationsEnabled = useDeviceStore((state) => state.setNotificationsEnabled)
  const setCloudSync = useDeviceStore((state) => state.setCloudSync)
  const setOutdoorAqiApiEnabled = useDeviceStore((state) => state.setOutdoorAqiApiEnabled)
  const toggleDarkMode = useDeviceStore((state) => state.toggleDarkMode)
  const setAQIThreshold = useDeviceStore((state) => state.setAQIThreshold)

  return (
    <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
      <GlassCard>
        <SectionHeading eyebrow="Settings" title="Device and platform configuration" description="Control the identity, connectivity, alerts, and automation profile of the BreatheIQ system." />
        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Device Name</span>
            <input value={deviceName} onChange={(event) => setDeviceName(event.target.value)} className="w-full rounded-[18px] border border-slate-200 bg-white/80 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-white/5 dark:text-white" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Timezone</span>
            <input value={timezone} onChange={(event) => setTimezone(event.target.value)} className="w-full rounded-[18px] border border-slate-200 bg-white/80 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-white/5 dark:text-white" />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">AQI Threshold</span>
            <input type="range" min={50} max={200} value={threshold} onChange={(event) => setAQIThreshold(Number(event.target.value))} className="w-full accent-emerald-600" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ['Notifications', notificationsEnabled, setNotificationsEnabled],
              ['Cloud Sync', cloudSync, setCloudSync],
              ['Outdoor AQI API', outdoorAqiApiEnabled, setOutdoorAqiApiEnabled],
              ['Dark Mode', darkMode, toggleDarkMode],
            ].map(([label, enabled, setter]) => (
              <button key={label as string} type="button" onClick={() => { if (typeof enabled === 'boolean' && typeof setter === 'function') { if (label === 'Dark Mode') { toggleDarkMode(); return } ; (setter as (value: boolean) => void)(!enabled) } }} className="rounded-[22px] border border-white/60 bg-white/70 p-4 text-left shadow-sm dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{label as string}</p>
                  <StatusPill tone={enabled ? 'success' : 'neutral'}>{enabled ? 'On' : 'Off'}</StatusPill>
                </div>
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="space-y-6">
        <GlassCard>
          <SectionHeading eyebrow="Firmware" title="Device intelligence" description="Operational metadata prepared for OTA updates, device sharing, and future assistant features." />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ['OTA Firmware', 'Ready'],
              ['Home Assistant', 'Planned'],
              ['Voice Assistant', 'Planned'],
              ['Multiple Devices', 'Supported by architecture'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[22px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeading eyebrow="About Device" title="Smart humidifier platform" description="An ESP32-driven bio-enzyme purification system with a premium dashboard shell." />
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">This interface is structured to absorb future authentication, firmware update pipelines, device sharing, and cloud notifications without redesigning the core layout.</p>
        </GlassCard>
      </div>
    </div>
  )
}
