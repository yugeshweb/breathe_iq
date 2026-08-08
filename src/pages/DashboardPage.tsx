import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Droplets, Gauge, Leaf, Thermometer, Wind } from 'lucide-react'
import { fetchAnalyticsSeries, fetchDashboardSnapshot, fetchSummaryMetrics } from '@/services/api'
import { useDeviceStore } from '@/store/deviceStore'
import { AQIGauge, ComparisonChartPanel, EfficiencyChart, SprayAnalysisPanel, TrendChartPanel } from '@/components/charts'
import { GlassCard, MetricTile, SectionHeading, StatusPill } from '@/components/ui'
import { HumidifierScene } from '@/components/humidifier'
import { getAqiCategory } from '@/utils/aqi'
import { getSummaryMetrics } from '@/data/mock'

export function DashboardPage() {
  const liveSnapshot = useDeviceStore((state) => state.liveSnapshot)
  const alerts = useDeviceStore((state) => state.alerts)
  const notifications = useDeviceStore((state) => state.notifications)
  const range = useDeviceStore((state) => state.activeRange)

  const { data: snapshotData } = useQuery({
    queryKey: ['dashboard-snapshot'],
    queryFn: fetchDashboardSnapshot,
    refetchInterval: 5000,
    staleTime: 2500,
  })

  const { data: series = [] } = useQuery({
    queryKey: ['analytics-series', range],
    queryFn: () => fetchAnalyticsSeries(range),
    staleTime: 5000,
  })

  const { data: summaryMetrics = getSummaryMetrics() } = useQuery({
    queryKey: ['summary-metrics'],
    queryFn: fetchSummaryMetrics,
    staleTime: 30000,
  })

  const snapshot = liveSnapshot ?? snapshotData ?? null

  const metrics = useMemo(
    () =>
      snapshot
        ? [
            { label: 'AQI', value: snapshot.indoorAQI, change: getAqiCategory(snapshot.indoorAQI), icon: <Gauge className="h-4 w-4" />, tone: 'green' as const },
            { label: 'PM2.5', value: snapshot.pm25, change: 'µg/m³', icon: <Droplets className="h-4 w-4" />, tone: 'amber' as const },
            { label: 'PM10', value: snapshot.pm10, change: 'µg/m³', icon: <Thermometer className="h-4 w-4" />, tone: 'amber' as const },
            { label: 'VOC', value: snapshot.voc, change: 'ppb', icon: <Leaf className="h-4 w-4" />, tone: 'emerald' as const },
            { label: 'NOx', value: snapshot.nox, change: 'ppb', icon: <Droplets className="h-4 w-4" />, tone: 'violet' as const },
            { label: 'CO₂', value: snapshot.co2, change: 'ppm', icon: <Wind className="h-4 w-4" />, tone: 'amber' as const },
          ]
        : [],
    [snapshot],
  )

  const aiInsights = snapshot
    ? [
        `Indoor AQI has improved by ${snapshot.airImprovedBy}% after today's spray cycles.`,
        `Average spray duration is ${useDeviceStore.getState().sprayDurationSeconds} seconds.`,
        `Estimated next spray in approximately ${useDeviceStore.getState().sprayIntervalMinutes} minutes based on current configuration.`,
        `Bioenzyme tank is expected to last another ${Math.max(1, Math.round(snapshot.tankLevel / 12))} days.`,
        snapshot.indoorAQI < snapshot.outdoorAQI ? 'Current indoor air quality is significantly better than outdoor air quality.' : 'Indoor and outdoor conditions are approaching parity.',
      ]
    : []

  return (
    <div className="grid gap-6">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.9fr_0.9fr]">
        <HumidifierScene snapshot={snapshot} />
        <AQIGauge value={snapshot?.indoorAQI ?? 0} />
        <GlassCard className="space-y-5">
          <SectionHeading eyebrow="AI Insights" title="Narrative intelligence" description="A concise summary generated from the current air pattern, device state, and recent spray behavior." />
          <div className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {aiInsights.map((line) => (
              <p key={line} className="rounded-[18px] border border-white/60 bg-white/70 px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/5">{line}</p>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <StatusPill tone={snapshot?.spraying ? 'warning' : 'success'}>{snapshot?.spraying ? 'Mist active' : 'Idle state'}</StatusPill>
            <StatusPill tone={snapshot && snapshot.indoorAQI <= 100 ? 'success' : 'warning'}>{snapshot ? getAqiCategory(snapshot.indoorAQI) : 'Loading'}</StatusPill>
            <StatusPill tone="neutral">{notifications.length} notifications</StatusPill>
            <StatusPill tone={alerts.length ? 'warning' : 'success'}>{alerts.length} alerts</StatusPill>
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {metrics.map((metric) => (
          <MetricTile key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <TrendChartPanel
          title="Live environmental trends"
          description="Track AQI, temperature, humidity, PM2.5, PM10, VOC, NOx, SOx, and CO2 over the current period."
          data={series}
          range={range}
          lines={[
            { key: 'aqi', label: 'AQI', color: '#0B6B3A' },
            { key: 'temperature', label: 'Temperature', color: '#34D399' },
            { key: 'humidity', label: 'Humidity', color: '#14B8A6' },
          ]}
        />
        <ComparisonChartPanel indoorAQI={snapshot?.indoorAQI ?? 0} outdoorAQI={snapshot?.outdoorAQI ?? 0} improvement={snapshot?.airImprovedBy ?? 0} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <SprayAnalysisPanel beforeAQI={snapshot ? snapshot.indoorAQI + 34 : 126} afterAQI={snapshot?.indoorAQI ?? 0} />
        <EfficiencyChart data={series} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <GlassCard>
          <SectionHeading eyebrow="Summary" title="Environmental performance" description="A high-level snapshot of the entire device and room profile." />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {summaryMetrics.map((item) => (
              <div key={item.label} className="rounded-[22px] border border-white/60 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="text-display mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{item.trend}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <SectionHeading eyebrow="Alerts" title="Smart notifications" description="Real-time status events that help the operator act quickly when the environment changes." />
          <div className="mt-4 space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="rounded-[22px] border border-white/60 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{alert.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">{alert.recommendedAction}</p>
                  </div>
                  <StatusPill tone={alert.priority === 'High' ? 'danger' : alert.priority === 'Medium' ? 'warning' : 'neutral'}>{alert.priority}</StatusPill>
                </div>
                <p className="mt-3 text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{alert.timestamp}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  )
}
