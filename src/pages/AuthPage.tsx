import { Link } from 'react-router-dom'
import { Fingerprint, Lock, Mail } from 'lucide-react'
import { ActionButton, GlassCard } from '@/components/ui'

export function AuthPage() {
  return (
    <div className="mx-auto grid min-h-screen max-w-[1200px] place-items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[0.94fr_1.06fr]">
        <GlassCard className="flex flex-col justify-between overflow-hidden">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700/80 dark:text-emerald-300">Access</p>
            <h1 className="text-display mt-4 text-4xl font-semibold text-slate-950 dark:text-white md:text-5xl">Secure entry to BreatheIQ</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">Future-ready for Firebase, Supabase, and device sharing. This screen is designed as a premium authentication gateway rather than a generic login panel.</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ['Session Security', 'Planned support for multi-factor and token-based login.'],
              ['Device Sharing', 'Enable future team collaboration across multiple units.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-[22px] border border-white/60 bg-white/70 p-4 text-sm text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <p className="font-semibold text-slate-900 dark:text-white">{title}</p>
                <p className="mt-2 leading-6">{description}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-600 text-white shadow-[0_18px_45px_rgba(11,107,58,0.24)]">
              <Fingerprint className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700/80 dark:text-emerald-300">Sign in</p>
              <h2 className="text-display text-2xl font-semibold text-slate-950 dark:text-white">Welcome back</h2>
            </div>
          </div>
          <form className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Email</span>
              <div className="flex items-center gap-3 rounded-[18px] border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <Mail className="h-4 w-4 text-emerald-500" />
                <input type="email" placeholder="lab@breatheiq.ai" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-white" />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Password</span>
              <div className="flex items-center gap-3 rounded-[18px] border border-slate-200 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <Lock className="h-4 w-4 text-emerald-500" />
                <input type="password" placeholder="••••••••" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-white" />
              </div>
            </label>
            <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-emerald-600" />
                Keep me signed in
              </label>
              <a href="#" className="font-medium text-emerald-600 dark:text-emerald-300">Forgot password?</a>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/app"><ActionButton type="button">Enter Dashboard</ActionButton></Link>
              <Link to="/"><ActionButton type="button" variant="ghost">Back to Landing</ActionButton></Link>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  )
}
