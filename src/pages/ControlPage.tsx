import { useQuery } from '@tanstack/react-query'
import type { LucideIcon } from 'lucide-react'
import { Power, Sparkles, SlidersHorizontal, Zap } from 'lucide-react'
import { connectDevice, disconnectDevice, fetchDashboardSnapshot, setAQIThreshold, setAutoMode, setManualMode, setSprayInterval, sprayNow, stopSpray } from '@/services/api'
import { useDeviceStore } from '@/store/deviceStore'
import { ActionButton, GlassCard, SectionHeading, StatusPill } from '@/components/ui'
import { HumidifierScene } from '@/components/humidifier'
import { cn } from '@/lib/cn'

function ToggleTile({
  icon: Icon,
  label,
  active,
  activeText,
  idleText,
  onClick,
}: {
  icon: LucideIcon
  label: string
  active: boolean
  activeText: string
  idleText: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center justify-between gap-3 rounded-[20px] border px-4 py-3.5 text-left transition',
        active
          ? 'border-emerald-500/30 bg-emerald-500/12 dark:border-emerald-400/25 dark:bg-emerald-400/10'
          : 'border-slate-200 bg-white/70 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10',
      )}
    >
      <span className={cn('flex items-center gap-2 text-sm font-semibold', active ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300')}>
        <Icon className="h-4 w-4" /> {label}
      </span>
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
          active ? 'bg-emerald-500 text-white' : 'bg-slate-500/10 text-slate-500 dark:bg-white/10 dark:text-slate-300',
        )}
      >
        <span className={cn('h-1.5 w-1.5 rounded-full', active ? 'bg-white' : 'bg-slate-400')} />
        {active ? activeText : idleText}
      </span>
    </button>
  )
}

export function ControlPage() {
  const snapshot = useDeviceStore((state) => state.liveSnapshot)
  const mode = useDeviceStore((state) => state.mode)
  const threshold = useDeviceStore((state) => state.aqiThreshold)
  const interval = useDeviceStore((state) => state.sprayIntervalMinutes)
  const duration = useDeviceStore((state) => state.sprayDurationSeconds)
  const intensity = useDeviceStore((state) => state.sprayIntensity)
  const connected = useDeviceStore((state) => state.connected)
  const spraying = useDeviceStore((state) => state.spraying)
  const setSprayDurationSeconds = useDeviceStore((state) => state.setSprayDurationSeconds)
  const setSprayIntensity = useDeviceStore((state) => state.setSprayIntensity)
  const setAQIThresholdLocal = useDeviceStore((state) => state.setAQIThreshold)
  const setSprayIntervalLocal = useDeviceStore((state) => state.setSprayIntervalMinutes)

  useQuery({
    queryKey: ['control-snapshot'],
    queryFn: fetchDashboardSnapshot,
    refetchInterval: 7000,
    staleTime: 4000,
  })

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[1.02fr_0.98fr]">
      <GlassCard>
        <SectionHeading eyebrow="Device Control" title="Premium control center" description="Operate the ESP32 directly, adjust automation, and keep the humidifier aligned with the indoor air state." />
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <ToggleTile
            icon={Power}
            label="Power"
            active={connected}
            activeText="On"
            idleText="Off"
            onClick={() => void (connected ? disconnectDevice() : connectDevice())}
          />
          <ToggleTile
            icon={Sparkles}
            label="Spray"
            active={spraying}
            activeText="Active"
            idleText="Idle"
            onClick={() => void (spraying ? stopSpray() : sprayNow())}
          />
          <ToggleTile
            icon={SlidersHorizontal}
            label="Mode"
            active={mode === 'auto'}
            activeText="Auto"
            idleText="Manual"
            onClick={() => void (mode === 'auto' ? setManualMode() : setAutoMode())}
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Spray Above AQI {threshold}</p>
              <StatusPill tone={mode === 'auto' ? 'success' : 'neutral'}>{mode === 'auto' ? 'Auto mode' : 'Manual mode'}</StatusPill>
            </div>
            <input type="range" min={50} max={200} value={threshold} onChange={(event) => { const value = Number(event.target.value); setAQIThresholdLocal(value); void setAQIThreshold(value) }} className="mt-4 w-full accent-emerald-600" />
          </div>
          <div className="rounded-[24px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Mist Intensity</p>
              <StatusPill tone="info">{intensity}</StatusPill>
            </div>
            <div className="mt-4 flex gap-2">
              {(['Low', 'Medium', 'High'] as const).map((option) => (
                <button key={option} type="button" onClick={() => setSprayIntensity(option)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${intensity === option ? 'bg-emerald-600 text-white' : 'bg-white/80 text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Spray Duration</p>
            <div className="mt-4 flex gap-2">
              {[5, 10, 20].map((option) => (
                <button key={option} type="button" onClick={() => setSprayDurationSeconds(option)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${duration === option ? 'bg-emerald-600 text-white' : 'bg-white/80 text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
                  {option} sec
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Spray Repeat</p>
            <div className="mt-4 flex gap-2">
              {[60, 120, 360].map((option) => (
                <button key={option} type="button" onClick={() => { setSprayIntervalLocal(option); void setSprayInterval(option) }} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${interval === option ? 'bg-emerald-600 text-white' : 'bg-white/80 text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
                  Every {option / 60}h
                </button>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-6">
        <HumidifierScene snapshot={snapshot} />
        <GlassCard>
          <SectionHeading eyebrow="Device Status" title="Control summary" description="Live state for power, connectivity, and recent spray operation." />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ['ESP32', connected ? 'Online' : 'Offline'],
              ['WiFi', `${snapshot?.wifiStrength ?? 94}%`],
              ['Tank', `${snapshot?.tankLevel ?? 78}%`],
              ['Last Spray', snapshot ? new Date(snapshot.lastSpray).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '—'],
              ['Spray State', spraying ? 'Active' : 'Idle'],
              ['Firmware', snapshot?.firmwareVersion ?? '1.4.2'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[22px] border border-white/60 bg-white/70 p-4 text-sm dark:border-white/10 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <ActionButton variant="soft"><Zap className="h-4 w-4" /> Firmware Update</ActionButton>
            <ActionButton variant="ghost">Factory Reset</ActionButton>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
