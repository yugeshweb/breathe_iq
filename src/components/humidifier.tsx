import { useId } from 'react'
import { motion } from 'framer-motion'
import { Wifi, Sparkles } from 'lucide-react'
import type { DeviceSnapshot } from '@/types'
import { getAqiTone } from '@/utils/aqi'
import { cn } from '@/lib/cn'

export function HumidifierScene({ snapshot }: { snapshot: DeviceSnapshot | null }) {
  const gradientId = useId()
  const spraying = snapshot?.spraying ?? false
  const tone = getAqiTone(snapshot?.indoorAQI ?? 88)
  const tankLevel = snapshot?.tankLevel ?? 78
  const liquidHeight = Math.max(6, (tankLevel / 100) * 92)
  const liquidY = 176 - liquidHeight
  const mistWisps = [
    { id: 'wisp-a', spread: -24, delay: 0 },
    { id: 'wisp-b', spread: -8, delay: 0.16 },
    { id: 'wisp-c', spread: 8, delay: 0.32 },
    { id: 'wisp-d', spread: 24, delay: 0.48 },
  ]

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(236,253,245,0.6))] p-5 shadow-[0_28px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(8,15,12,0.92),rgba(7,17,13,0.7))]">
      <div className="absolute inset-0 bg-grid-soft opacity-35" />
      <div className="absolute -left-8 top-4 h-32 w-32 rounded-full bg-emerald-300/20 blur-3xl animate-drift" />
      <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-green-200/30 blur-3xl animate-drift" />

      <div className="relative flex min-h-[520px] flex-col items-center justify-between">
        <div className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
          <motion.span
            animate={spraying ? { opacity: [0.78, 1, 0.78], y: [0, -1, 0] } : { opacity: [0.72, 0.9, 0.72] }}
            transition={{ duration: spraying ? 1.1 : 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2"
          >
            <Sparkles className={cn('h-4 w-4 text-emerald-500', spraying ? 'animate-pulse' : '')} />
            Bio-Enzyme Flow
          </motion.span>
          <span className={cn('inline-flex items-center gap-2', spraying ? 'text-emerald-600' : 'text-slate-500 dark:text-slate-300')}>
            <Wifi className={cn('h-4 w-4', spraying ? 'animate-pulse text-emerald-500' : '')} />
            {snapshot?.wifiStrength ?? 94}% WiFi
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-7 py-4">
          <div className="relative h-60 w-60">
            <motion.div
              aria-hidden
              animate={{ scaleX: [1, 0.8, 1], opacity: [0.34, 0.16, 0.34] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-3 left-1/2 h-6 w-28 -translate-x-1/2 rounded-full bg-emerald-950/30 blur-xl dark:bg-black/50"
            />

            <motion.div
              animate={{ y: [0, -12, 0], rotate: [-1.4, 1.4, -1.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <div className="absolute left-1/2 top-[6%] h-14 w-14 -translate-x-1/2 rounded-full bg-emerald-300/40 blur-2xl" />

              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full drop-shadow-[0_18px_28px_rgba(6,95,70,0.28)]">
                <defs>
                  <linearGradient id={`tank-${gradientId}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ECFDF5" stopOpacity="0.96" />
                    <stop offset="48%" stopColor="#A7F3D0" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0.96" />
                  </linearGradient>
                  <linearGradient id={`liquid-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.92" />
                  </linearGradient>
                  <linearGradient id={`lid-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0F766E" />
                    <stop offset="100%" stopColor="#022C22" />
                  </linearGradient>
                  <linearGradient id={`nozzle-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#134E4A" />
                    <stop offset="100%" stopColor="#022C22" />
                  </linearGradient>
                  <clipPath id={`tankClip-${gradientId}`}>
                    <rect x="40" y="80" width="120" height="100" rx="48" />
                  </clipPath>
                </defs>

                <ellipse cx="100" cy="184" rx="46" ry="8" className="fill-emerald-950/15 dark:fill-black/40" />

                <rect x="40" y="80" width="120" height="100" rx="48" fill={`url(#tank-${gradientId})`} stroke="rgba(6,95,70,0.35)" strokeWidth="1.5" />

                <motion.rect
                  x="40"
                  width="120"
                  animate={{ height: liquidHeight, y: liquidY }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  fill={`url(#liquid-${gradientId})`}
                  clipPath={`url(#tankClip-${gradientId})`}
                />

                <ellipse cx="68" cy="118" rx="13" ry="40" fill="white" opacity="0.22" transform="rotate(-12 68 118)" />

                <rect x="52" y="46" width="96" height="42" rx="21" fill={`url(#lid-${gradientId})`} />
                <rect x="52" y="79" width="96" height="5" className="fill-emerald-950/25" />

                <rect x="86" y="14" width="28" height="36" rx="12" fill={`url(#nozzle-${gradientId})`} />
                <rect x="90" y="19" width="4" height="24" rx="2" fill="rgba(255,255,255,0.16)" />
                <ellipse cx="100" cy="15" rx="10" ry="3.4" fill="#022C22" />

                <motion.circle
                  cx="100"
                  cy="67"
                  r="4.5"
                  fill={spraying ? '#6EE7B7' : '#94A3B8'}
                  animate={spraying ? { opacity: [0.6, 1, 0.6] } : { opacity: 0.7 }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>

              {mistWisps.map((wisp) => (
                <motion.div
                  key={wisp.id}
                  animate={{
                    x: [0, wisp.spread],
                    y: spraying ? [0, -88] : [0, -54],
                    opacity: [0, 0.9, 0],
                    scaleY: [0.6, 1.3],
                  }}
                  transition={{ duration: spraying ? 1.3 : 2.4, repeat: Infinity, ease: 'easeOut', delay: wisp.delay }}
                  style={{ top: '5%' }}
                  className="absolute left-1/2 h-14 w-2 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,rgba(209,250,229,0.95),rgba(52,211,153,0))] blur-[2px]"
                />
              ))}
            </motion.div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <span className={cn('h-1.5 w-1.5 rounded-full', spraying ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400')} />
            ESP32 · {spraying ? 'Spraying' : 'Stable'}
          </div>

          <div className="w-full max-w-70">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
              <span>Bioenzyme Tank</span>
              <span className="text-emerald-700 dark:text-emerald-300">{tankLevel}%</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/70 shadow-inner dark:bg-white/10">
              <motion.div
                animate={{ width: `${tankLevel}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-linear-to-r from-emerald-500 to-emerald-400"
              />
            </div>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 text-sm md:grid-cols-4">
          {[
            ['AQI', snapshot?.indoorAQI ?? 86],
            ['PM2.5', snapshot?.pm25 ?? 34],
            ['Temp', `${snapshot?.temperature ?? 27.2}°C`],
            ['Humidity', `${snapshot?.humidity ?? 57}%`],
          ].map(([label, value]) => (
            <div key={label as string} className="rounded-[22px] border border-white/60 bg-white/70 px-4 py-3 text-slate-600 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              <p className="truncate text-[9px] uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">{label}</p>
              <p className={cn('mt-2 text-base md:text-lg font-semibold', tone.includes('violet') ? 'text-violet-600' : 'text-slate-900 dark:text-white')}>
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-8 bottom-4 h-14 rounded-full bg-emerald-400/10 blur-3xl" />
    </div>
  )
}
