import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { fetchAnalyticsSeries } from '@/services/api'
import { useDeviceStore } from '@/store/deviceStore'
import { ComparisonChartPanel, EfficiencyChart, TrendChartPanel } from '@/components/charts'
import { GlassCard, SectionHeading, StatusPill } from '@/components/ui'
import { formatValue } from '@/utils/aqi'

export function AnalyticsPage() {
  const range = useDeviceStore((state) => state.activeRange)
  const setRange = useDeviceStore((state) => state.setActiveRange)
  const snapshot = useDeviceStore((state) => state.liveSnapshot)

  const { data: series = [] } = useQuery({
    queryKey: ['analytics-series', range],
    queryFn: () => fetchAnalyticsSeries(range),
    staleTime: 30000,
  })

  const currentSnapshot = snapshot

  const correlation = useMemo(() => {
    if (!series.length) return 'High AQI events remain positively correlated with VOC and PM spikes.'
    const avgAqi = series.reduce((sum, point) => sum + point.aqi, 0) / series.length
    return avgAqi > 100
      ? 'AQI is still highly responsive to spray cycles, which makes threshold automation worthwhile.'
      : 'Air quality remains healthy and spray cycles are smoothing the pollutant curve effectively.'
  }, [series])

  return (
    <div className="grid gap-6">
      <GlassCard>
        <SectionHeading eyebrow="Analytics" title="Professional environmental analytics" description="Use time filters to inspect the response curve for AQI, temperature, humidity, and pollutant counts." action={<StatusPill tone="success">{range.toUpperCase()}</StatusPill>} />
        <div className="mt-4 flex flex-wrap gap-2">
          {(['1h', '24h', 'week', 'month'] as const).map((item) => (
            <button key={item} type="button" onClick={() => setRange(item)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${range === item ? 'bg-emerald-600 text-white' : 'bg-white/80 text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
              {item === '1h' ? '1 Hour' : item === '24h' ? '24 Hours' : item === 'week' ? 'Week' : 'Month'}
            </button>
          ))}
        </div>
      </GlassCard>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <TrendChartPanel
          title="AQI and environmental trends"
          description="The centerline chart highlights how the room responds to spray events over the selected window."
          data={series}
          range={range}
          lines={[
            { key: 'aqi', label: 'AQI', color: '#0B6B3A' },
            { key: 'temperature', label: 'Temperature', color: '#34D399' },
            { key: 'humidity', label: 'Humidity', color: '#14B8A6' },
          ]}
        />
        <ComparisonChartPanel indoorAQI={currentSnapshot?.indoorAQI ?? 0} outdoorAQI={currentSnapshot?.outdoorAQI ?? 0} improvement={currentSnapshot?.airImprovedBy ?? 0} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <EfficiencyChart data={series} />
        <GlassCard>
          <SectionHeading eyebrow="Correlation" title="Advanced relationship analysis" description="A narrative summary that follows the data model and helps operators reason about changing conditions." />
          <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <p>{correlation}</p>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                ['Average AQI', formatValue(series.reduce((sum, point) => sum + point.aqi, 0) / Math.max(1, series.length), 0)],
                ['Average Temp', `${formatValue(series.reduce((sum, point) => sum + point.temperature, 0) / Math.max(1, series.length), 1)}°C`],
                ['Average Humidity', `${formatValue(series.reduce((sum, point) => sum + point.humidity, 0) / Math.max(1, series.length), 1)}%`],
                ['Peak PM2.5', formatValue(Math.max(...series.map((point) => point.pm25)), 0)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[22px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="text-display mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  )
}
