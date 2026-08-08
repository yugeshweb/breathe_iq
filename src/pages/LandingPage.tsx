import { Link } from 'react-router-dom'
import { ArrowRight, Cloud, Cpu, Leaf, LineChart, Sparkles, Waves } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { getLandingFeatures, getWorkflowSteps } from '@/data/mock'
import { ActionButton, GlassCard, SectionHeading } from '@/components/ui'
import { HumidifierScene } from '@/components/humidifier'
import { cn } from '@/lib/cn'

const featureIconMap: Record<string, LucideIcon> = {
  spark: Sparkles,
  leaf: Leaf,
  control: Cpu,
  cloud: Cloud,
  chart: LineChart,
  mist: Waves,
}

const featureSpans = ['md:col-span-2', '', '', 'md:col-span-2', '', '']

const heroStats = [
  ['< 3 min', 'Setup to first spray cycle'],
  ['98%', 'Bio-enzyme purification rate'],
  ['24/7', 'Autonomous threshold monitoring'],
]

export function LandingPage() {
  const features = getLandingFeatures()
  const workflowSteps = getWorkflowSteps()

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-[-8rem] top-20 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl animate-drift" />
      <div className="absolute right-[-8rem] top-0 h-80 w-80 rounded-full bg-green-200/30 blur-3xl animate-drift" />
      <div className="mx-auto max-w-[1700px] px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between rounded-full border border-white/70 bg-white/70 px-5 py-3 backdrop-blur-xl shadow-[0_18px_45px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/5">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-[0_18px_45px_rgba(11,107,58,0.28)]">
              <Waves className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700/80 dark:text-emerald-300">BreatheIQ</p>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-200 md:flex">
            <a href="#features">Features</a>
            <a href="#workflow">Workflow</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/auth" className="hidden rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white sm:inline-flex">
              Learn More
            </Link>
            <Link to="/app">
              <ActionButton>
                View Dashboard <ArrowRight className="h-4 w-4" />
              </ActionButton>
            </Link>
          </div>
        </header>

        <section className="relative grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <span
            aria-hidden
            className="text-display pointer-events-none absolute -left-6 -top-24 hidden select-none text-[15rem] font-bold leading-none text-emerald-900/[0.035] lg:block dark:text-emerald-200/[0.035]"
          >
            AIR
          </span>

          <div className="relative">
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-display mt-6 max-w-3xl text-5xl font-semibold leading-[0.92] text-slate-950 dark:text-white md:text-7xl">
              Breathe<span className="text-emerald-600">IQ</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 md:text-xl">
              A commercial-grade IoT dashboard for a smart humidifier that senses air quality, dispenses spider plant bioenzyme aerosol, and turns indoor environments into calmer, cleaner spaces.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/app"><ActionButton>View Dashboard</ActionButton></Link>
              <Link to="/auth"><ActionButton variant="ghost">Learn More</ActionButton></Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12 flex flex-wrap gap-x-10 gap-y-6 border-t border-emerald-900/10 pt-7 dark:border-white/10"
            >
              {heroStats.map(([value, label]) => (
                <div key={label}>
                  <p className="text-display text-3xl font-semibold text-slate-950 dark:text-white">{value}</p>
                  <p className="mt-1 max-w-44 text-xs leading-5 text-slate-500 dark:text-slate-400">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
          <HumidifierScene snapshot={null} />
        </section>

        <section id="features" className="py-10">
          <SectionHeading eyebrow="Features" title="Commercial-grade intelligence" description="Beautifully composed dashboard modules for monitoring, control, analytics, and future cloud scale." />
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = featureIconMap[feature.icon] ?? Sparkles
              const big = index === 0
              return (
                <GlassCard key={feature.title} className={cn('h-full', featureSpans[index])}>
                  {big ? (
                    <div className="flex h-full flex-col">
                      <div className="relative grid h-14 w-14 shrink-0 place-items-center">
                        <div className="absolute inset-0 rounded-2xl bg-emerald-500/20 blur-lg" />
                        <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-emerald-600 text-white shadow-[0_18px_45px_rgba(11,107,58,0.28)]">
                          <Icon className="h-7 w-7" />
                        </div>
                      </div>
                      <h3 className="text-display mt-6 text-2xl font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                      <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-300">{feature.description}</p>
                    </div>
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-[0_18px_45px_rgba(11,107,58,0.24)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">{feature.description}</p>
                      </div>
                    </div>
                  )}
                </GlassCard>
              )
            })}
          </div>
        </section>

        <section id="workflow" className="py-10">
          <SectionHeading eyebrow="Workflow" title="Sensor to user feedback loop" description="A premium narrative that explains how the smart humidifier flows from sensing to action." />
          <div className="relative mt-4">
            <div className="absolute inset-x-6 top-6 hidden h-px bg-linear-to-r from-transparent via-emerald-500/25 to-transparent md:block" />
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
              {workflowSteps.map((step, index) => (
                <div key={step.title} className="relative flex flex-col items-start gap-4">
                  <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-emerald-500/30 bg-(--bg-top) text-sm font-semibold text-emerald-700 shadow-sm dark:border-emerald-400/30 dark:text-emerald-300">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{step.title}</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-500 dark:text-slate-400">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

<footer id="contact" className="border-t border-white/60 pt-10 dark:border-white/10">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700/80 dark:text-emerald-300">
                <Waves className="h-4 w-4" /> BreatheIQ
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">Designed for a premium green-and-white biotechnology dashboard experience.</p>
            </div>
            <div className="flex gap-12 text-sm">
              <div className="space-y-2.5">
                <p className="font-semibold text-slate-900 dark:text-white">Product</p>
                <a href="#features" className="block text-slate-500 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">Features</a>
                <a href="#workflow" className="block text-slate-500 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">Workflow</a>
              </div>
              <div className="space-y-2.5">
                <p className="font-semibold text-slate-900 dark:text-white">Company</p>
                <Link to="/auth" className="block text-slate-500 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">Sign in</Link>
                <Link to="/app" className="block text-slate-500 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">Dashboard</Link>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-white/60 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:text-slate-500">
            <p>© 2026 BreatheIQ. All rights reserved.</p>
            <p>About • Research • Documentation • GitHub • Contact</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
