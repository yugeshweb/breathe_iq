import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { formatValue } from '@/utils/aqi'

export function GlassCard({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <motion.section
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={cn('glass-panel rounded-[28px] p-5 md:p-6', className)}
    >
      {children}
    </motion.section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700/80">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-display text-2xl font-semibold text-slate-900 md:text-3xl dark:text-white">
          {title}
        </h2>
        {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-300">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function AnimatedNumber({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(value)
  const previousValue = useRef(value)

  useEffect(() => {
    let frame = 0
    const start = previousValue.current
    const change = value - start
    const startTime = performance.now()

    const animate = (now: number) => {
      const progress = Math.min(1, (now - startTime) / 700)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(start + change * eased)
      if (progress < 1) {
        frame = window.requestAnimationFrame(animate)
      } else {
        previousValue.current = value
      }
    }

    frame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frame)
  }, [value])

  return <span>{formatValue(displayValue, decimals)}{suffix}</span>
}

export function MetricTile({
  label,
  value,
  change,
  icon,
  suffix,
  tone = 'emerald',
}: {
  label: string
  value: number | string
  change?: string
  icon?: ReactNode
  suffix?: string
  tone?: 'emerald' | 'green' | 'amber' | 'red' | 'violet'
}) {
  const toneClasses: Record<typeof tone, string> = {
    emerald: 'from-emerald-500/15 to-transparent text-emerald-600',
    green: 'from-green-500/15 to-transparent text-green-600',
    amber: 'from-amber-500/15 to-transparent text-amber-600',
    red: 'from-red-500/15 to-transparent text-red-600',
    violet: 'from-violet-500/15 to-transparent text-violet-600',
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        'rounded-[24px] border border-white/60 bg-gradient-to-br p-4 shadow-[0_18px_45px_rgba(15,23,42,0.05)] backdrop-blur-xl dark:border-white/10 dark:shadow-black/20',
        toneClasses[tone],
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-slate-500 dark:text-slate-300">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            {typeof value === 'number' ? <AnimatedNumber value={value} suffix={suffix} /> : value}
          </p>
          {change ? <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-300">{change}</p> : null}
        </div>
        {icon ? (
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/85 text-slate-700 shadow-sm dark:bg-white/10 dark:text-white">
            {icon}
          </div>
        ) : null}
      </div>
    </motion.div>
  )
}

export function StatusPill({
  tone = 'info',
  children,
}: {
  tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  children: ReactNode
}) {
  const tones: Record<typeof tone, string> = {
    success: 'bg-emerald-500/15 text-emerald-700 ring-emerald-500/30 dark:bg-emerald-400/15 dark:text-emerald-300 dark:ring-emerald-400/30',
    warning: 'bg-amber-500/15 text-amber-700 ring-amber-500/30 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/30',
    danger: 'bg-red-500/15 text-red-700 ring-red-500/30 dark:bg-red-400/15 dark:text-red-300 dark:ring-red-400/30',
    info: 'bg-sky-500/15 text-sky-700 ring-sky-500/30 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-sky-400/30',
    neutral: 'bg-slate-500/10 text-slate-600 ring-slate-500/20 dark:bg-white/10 dark:text-slate-300 dark:ring-white/15',
  }

  return <span className={cn('inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.02em] ring-1 shadow-sm', tones[tone])}>{children}</span>
}

export function ActionButton({
  children,
  variant = 'solid',
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'ghost' | 'soft'
}) {
  const styles: Record<typeof variant, string> = {
    solid: 'bg-emerald-600 text-white shadow-[0_18px_40px_rgba(11,107,58,0.28)] hover:bg-emerald-500',
    ghost: 'border border-slate-200 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white',
    soft: 'bg-emerald-500/12 text-emerald-700 hover:bg-emerald-500/18 dark:text-emerald-300',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5',
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
