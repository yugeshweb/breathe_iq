import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Download, Search, FileDown } from 'lucide-react'
import { fetchHistoryEvents } from '@/services/api'
import { GlassCard, SectionHeading, StatusPill } from '@/components/ui'
import { percentChange } from '@/utils/aqi'

export function HistoryPage() {
  const [search, setSearch] = useState('')
  const { data: events = [] } = useQuery({
    queryKey: ['history-events'],
    queryFn: fetchHistoryEvents,
    staleTime: 30000,
  })

  const filtered = useMemo(
    () => events.filter((event) => event.notes.toLowerCase().includes(search.toLowerCase()) || event.timestamp.toLowerCase().includes(search.toLowerCase())),
    [events, search],
  )

  const exportCsv = () => {
    const header = ['timestamp', 'beforeAQI', 'afterAQI', 'reduction', 'temperature', 'humidity', 'notes']
    const rows = filtered.map((event) => [event.timestamp, event.beforeAQI, event.afterAQI, event.reduction, event.temperature, event.humidity, event.notes])
    const csv = [header, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'breatheiq-history.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <GlassCard>
      <SectionHeading eyebrow="History" title="Spray event timeline" description="Search and export every spray cycle with reduction metrics and environmental notes." action={<button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"><Download className="h-4 w-4" /> Export CSV</button>} />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
          <Search className="h-4 w-4 text-emerald-500" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search spray events" className="w-64 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-white" />
        </div>
        <StatusPill tone="info">{filtered.length} records</StatusPill>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-white"><FileDown className="h-4 w-4" /> Export PDF</button>
      </div>
      <div className="mt-6 space-y-4">
        {filtered.map((event) => (
          <div key={event.id} className="rounded-[24px] border border-white/60 bg-white/70 p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] md:items-center">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{new Date(event.timestamp).toLocaleString()}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">{event.notes}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Before AQI</p>
                <p className="text-display mt-2 text-3xl font-semibold text-rose-600">{event.beforeAQI}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">After AQI</p>
                <p className="text-display mt-2 text-3xl font-semibold text-emerald-600">{event.afterAQI}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Reduction</p>
                <p className="text-display mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{percentChange(event.beforeAQI, event.afterAQI).toFixed(0)}%</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
              <StatusPill tone="neutral">Temp {event.temperature}°C</StatusPill>
              <StatusPill tone="neutral">Humidity {event.humidity}%</StatusPill>
              <StatusPill tone="success">{event.reduction}% reduction</StatusPill>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
