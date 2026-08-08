import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TimeRange, TrendPoint } from '@/types'
import { getAqiCategory, getAqiTone, percentChange } from '@/utils/aqi'
import { GlassCard, SectionHeading, StatusPill } from '@/components/ui'

const chartColors = ['#0B6B3A', '#34D399', '#A7F3D0', '#14B8A6', '#F59E0B']

export function AQIGauge({ value }: { value: number }) {
  const category = getAqiCategory(value)
  const tone = getAqiTone(value)
  const progress = Math.min(100, Math.round((value / 220) * 100))

  return (
    <GlassCard className="relative overflow-hidden">
      <SectionHeading eyebrow="Indoor AQI" title="Intelligent air gauge" description="Circular visual feedback that shifts with the air quality status." />
      <div className="mt-2 flex flex-col items-center justify-center gap-4 py-4">
        <div
          className="relative grid h-60 w-60 place-items-center rounded-full"
          style={{
            background: `conic-gradient(from 180deg, #0B6B3A 0%, #34D399 ${progress}%, rgba(15,23,42,0.06) ${progress}%, rgba(15,23,42,0.06) 100%)`,
          }}
        >
          <div className="grid h-44 w-44 place-items-center rounded-full border border-white/80 bg-white/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-white/10 dark:bg-slate-950/80">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">AQI</p>
              <p className="text-display mt-2 text-5xl font-semibold text-slate-900 dark:text-white">{value}</p>
              <p className={`mt-2 text-sm font-semibold bg-gradient-to-r ${tone} bg-clip-text text-transparent`}>{category}</p>
            </div>
          </div>
        </div>
        <StatusPill tone={value <= 50 ? 'success' : value <= 100 ? 'warning' : value <= 150 ? 'danger' : 'danger'}>
          Health status: {category}
        </StatusPill>
      </div>
    </GlassCard>
  )
}

function TooltipCard({ active, payload }: { active?: boolean; payload?: Array<{ value?: number; dataKey?: string; color?: string }> }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-2xl border border-white/70 bg-white/95 px-4 py-3 text-sm shadow-[0_18px_55px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90">
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 py-0.5 text-slate-600 dark:text-slate-200">
          <span>{entry.dataKey}</span>
          <span className="font-semibold" style={{ color: entry.color }}>{entry.value}</span>
        </div>
      ))}
    </div>
  )
}

export function TrendChartPanel({
  title,
  description,
  data,
  range,
  lines,
}: {
  title: string
  description: string
  data: TrendPoint[]
  range: TimeRange
  lines: Array<{ key: keyof TrendPoint; label: string; color: string }>
}) {
  return (
    <GlassCard className="h-full">
      <SectionHeading eyebrow={range.toUpperCase()} title={title} description={description} />
      <div className="mt-4 h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.16)" />
            <XAxis dataKey="label" tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<TooltipCard />} />
            {lines.map((line) => (
              <Line key={line.key} type="monotone" dataKey={line.key} stroke={line.color} strokeWidth={2.8} dot={false} />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

export function ComparisonChartPanel({ indoorAQI, outdoorAQI, improvement }: { indoorAQI: number; outdoorAQI: number; improvement: number }) {
  const data = [
    { name: 'Indoor', value: indoorAQI },
    { name: 'Outdoor', value: outdoorAQI },
  ]

  return (
    <GlassCard>
      <SectionHeading eyebrow="Indoor vs Outdoor" title="Air comparison" description={`Air improved by ${improvement}% after the latest spray cycles.`} />
      <div className="mt-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.16)" />
            <XAxis dataKey="name" tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip cursor={false} content={<TooltipCard />} />
            <Bar dataKey="value" radius={[18, 18, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={chartColors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

export function SprayAnalysisPanel({ beforeAQI, afterAQI }: { beforeAQI: number; afterAQI: number }) {
  const reduction = percentChange(beforeAQI, afterAQI)
  const chartData = [
    { label: 'Before', value: beforeAQI },
    { label: 'After', value: afterAQI },
  ]

  return (
    <GlassCard>
      <SectionHeading eyebrow="Spray Analysis" title="Before and after intervention" description="Track how aggressively the bioenzyme mist lowered the pollutant load." />
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="rounded-[24px] bg-rose-500/8 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-700/80">Before Spray</p>
          <p className="text-display mt-3 text-4xl font-semibold text-rose-600">{beforeAQI}</p>
        </div>
        <div className="text-center text-4xl text-emerald-500">↓</div>
        <div className="rounded-[24px] bg-emerald-500/10 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-700/80">After Spray</p>
          <p className="text-display mt-3 text-4xl font-semibold text-emerald-600">{afterAQI}</p>
        </div>
      </div>
      <div className="mt-5 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.14)" />
            <XAxis dataKey="label" tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<TooltipCard />} />
            <Area type="monotone" dataKey="value" stroke="#0B6B3A" fill="rgba(52,211,153,0.24)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex items-center justify-between rounded-[20px] bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-200">
        <span>Reduction</span>
        <span>{reduction.toFixed(0)}%</span>
      </div>
    </GlassCard>
  )
}

export function EfficiencyChart({ data }: { data: TrendPoint[] }) {
  const values = data.slice(-7).map((point) => ({ day: point.label, efficiency: Math.max(12, 100 - point.aqi / 2) }))

  return (
    <GlassCard>
      <SectionHeading eyebrow="Spray Efficiency" title="Purification uplift" description="Weekly efficiency trend derived from the latest AQI recovery curve." />
      <div className="mt-4 h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={values}>
            <CartesianGrid strokeDasharray="4 4" stroke="rgba(148,163,184,0.14)" />
            <XAxis dataKey="day" tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(100,116,139,0.9)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<TooltipCard />} />
            <Line type="monotone" dataKey="efficiency" stroke="#0B6B3A" strokeWidth={3} dot={{ r: 4, fill: '#34D399' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}
