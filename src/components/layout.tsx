import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bell, CalendarDays, LayoutDashboard, LineChart, Menu, MoonStar, Settings, ShieldAlert, SprayCan, SunMedium, UserCircle2, Waves } from 'lucide-react'
import { MdOutlineDevices } from 'react-icons/md'
import { useLiveFeed } from '@/hooks/useLiveFeed'
import { useDeviceStore } from '@/store/deviceStore'
import { StatusPill } from '@/components/ui'
import { cn } from '@/lib/cn'
import { formatValue, getAqiCategory } from '@/utils/aqi'

const navItems = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/control', label: 'Control', icon: SprayCan },
  { to: '/app/analytics', label: 'Analytics', icon: LineChart },
  { to: '/app/history', label: 'History', icon: CalendarDays },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

function formatClock(date: Date) {
  return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' }).format(date)
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).format(date)
}

const notificationToneDot: Record<string, string> = {
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  info: 'bg-sky-500',
}

function TopBar() {
  const snapshot = useDeviceStore((state) => state.liveSnapshot)
  const deviceName = useDeviceStore((state) => state.deviceName)
  const notifications = useDeviceStore((state) => state.notifications)
  const clearNotifications = useDeviceStore((state) => state.clearNotifications)
  const darkMode = useDeviceStore((state) => state.darkMode)
  const toggleDarkMode = useDeviceStore((state) => state.toggleDarkMode)
  const [now, setNow] = useState(() => new Date())
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notificationsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!notificationsOpen) return
    const handleClick = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [notificationsOpen])

  return (
    <div className="sticky top-0 z-40 border-b border-white/50 bg-[rgba(248,250,248,0.78)] px-4 py-4 backdrop-blur-2xl dark:border-white/10 dark:bg-[rgba(7,17,13,0.78)] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-425 items-center justify-between gap-4">
        <div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700/80 dark:text-emerald-300">{deviceName}</p>
            <h1 className="text-display text-2xl font-semibold text-slate-900 dark:text-white">BreatheIQ Control Center</h1>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{formatDate(now)} • {formatClock(now)} • {snapshot ? `${snapshot.city} • ${snapshot.weather}` : 'Loading device telemetry'}</p>
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <StatusPill tone={snapshot?.deviceStatus === 'online' ? 'success' : 'danger'}>
            {snapshot?.deviceStatus === 'online' ? 'Device online' : 'Device offline'}
          </StatusPill>
          <StatusPill tone={snapshot?.spraying ? 'warning' : 'neutral'}>{snapshot?.spraying ? 'Spraying now' : 'Idle'}</StatusPill>
          <button type="button" onClick={toggleDarkMode} aria-label="Toggle theme" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white">
            {darkMode ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}
          </button>
          <div className="relative" ref={notificationsRef}>
            <button
              type="button"
              onClick={() => setNotificationsOpen((value) => !value)}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <Bell className="h-5 w-5" />
              {notifications.length ? (
                <span className="absolute -top-1 -right-1 min-w-4.5 rounded-full bg-emerald-500 px-1 py-0.5 text-center text-[10px] font-bold leading-none text-white">{notifications.length}</span>
              ) : null}
            </button>

            {notificationsOpen ? (
              <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-[22px] border border-white/60 bg-white/95 p-3 shadow-[0_28px_70px_rgba(15,23,42,0.15)] backdrop-blur-2xl dark:border-white/10 dark:bg-[rgba(7,17,13,0.96)]">
                <div className="flex items-center justify-between px-1 pb-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</p>
                  {notifications.length ? (
                    <button type="button" onClick={clearNotifications} className="text-xs font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-300">
                      Clear all
                    </button>
                  ) : null}
                </div>
                {notifications.length ? (
                  <ul className="max-h-80 space-y-1.5 overflow-y-auto">
                    {notifications.map((item) => (
                      <li key={item.id} className="flex gap-2.5 rounded-2xl px-2 py-2 transition hover:bg-slate-100/70 dark:hover:bg-white/5">
                        <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', notificationToneDot[item.tone] ?? 'bg-slate-400')} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{item.message}</p>
                          <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">{item.timestamp}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-1 py-4 text-center text-sm text-slate-500 dark:text-slate-400">You're all caught up.</p>
                )}
              </div>
            ) : null}
          </div>
          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-2 shadow-sm dark:border-white/10 dark:bg-white/5">
            <UserCircle2 className="h-8 w-8 text-emerald-600" />
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-300">Operator</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Research Lab</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const snapshot = useDeviceStore((state) => state.liveSnapshot)
  const sidebarCollapsed = useDeviceStore((state) => state.sidebarCollapsed)
  const setSidebarCollapsed = useDeviceStore((state) => state.setSidebarCollapsed)
  const aqiCategory = snapshot ? getAqiCategory(snapshot.indoorAQI) : 'Good'

  return (
    <aside className={cn('fixed inset-y-0 left-0 z-50 hidden border-r border-white/50 bg-[rgba(248,250,248,0.82)] px-4 py-5 backdrop-blur-2xl dark:border-white/10 dark:bg-[rgba(7,17,13,0.86)] lg:flex lg:flex-col', sidebarCollapsed ? 'w-20' : 'w-71')}>
      <div className={cn('flex items-center gap-3', sidebarCollapsed ? 'flex-col' : 'justify-between')}>
        <button type="button" onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-[0_18px_45px_rgba(11,107,58,0.3)]">
            <Waves className="h-6 w-6" />
          </div>
          {!sidebarCollapsed ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-700/80 dark:text-emerald-300">BreatheIQ</p>
            </div>
          ) : null}
        </button>
        <button type="button" aria-label="Collapse sidebar" onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-600 shadow-sm transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {sidebarCollapsed ? (
        <div className="mt-6 flex flex-col items-center gap-1 rounded-[20px] bg-linear-to-br from-emerald-600 to-emerald-500 py-3 text-white shadow-[0_24px_60px_rgba(11,107,58,0.3)]" title={`Live AQI ${snapshot ? formatValue(snapshot.indoorAQI) : '—'} · ${aqiCategory}`}>
          <ShieldAlert className="h-4 w-4" />
          <p className="text-display text-lg font-semibold">{snapshot ? formatValue(snapshot.indoorAQI) : '—'}</p>
        </div>
      ) : (
        <div className="mt-6 rounded-[26px] bg-linear-to-br from-emerald-600 to-emerald-500 p-5 text-white shadow-[0_24px_60px_rgba(11,107,58,0.3)]">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-100">Live AQI</p>
          <p className="text-display mt-3 text-4xl font-semibold">{snapshot ? formatValue(snapshot.indoorAQI) : '—'}</p>
          <p className="mt-2 text-sm text-emerald-50/90">{aqiCategory}</p>
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-emerald-50/90">
            <ShieldAlert className="h-4 w-4" /> Automatic threshold {useDeviceStore.getState().aqiThreshold}
          </div>
        </div>
      )}

      <nav className="mt-6 flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition',
                active
                  ? 'bg-emerald-600 text-white shadow-[0_18px_50px_rgba(11,107,58,0.22)]'
                  : 'text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white',
                sidebarCollapsed && 'justify-center px-3',
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!sidebarCollapsed ? <span>{item.label}</span> : null}
            </NavLink>
          )
        })}
      </nav>

      {sidebarCollapsed ? (
        <div className="grid h-10 w-10 place-items-center self-center rounded-full border border-white/60 bg-white/70 shadow-sm dark:border-white/10 dark:bg-white/5" title={`Device Health · Firmware ${snapshot?.firmwareVersion ?? '1.4.2'} · WiFi ${snapshot?.wifiStrength ?? 94}% · Tank ${snapshot?.tankLevel ?? 78}%`}>
          <MdOutlineDevices className="h-5 w-5 text-emerald-500" />
        </div>
      ) : (
        <div className="rounded-3xl border border-white/60 bg-white/70 p-4 text-sm shadow-sm dark:border-white/10 dark:bg-white/5">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-300">
            <MdOutlineDevices className="h-5 w-5 text-emerald-500" /> Device Health
          </div>
          <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{snapshot?.firmwareVersion ?? '1.4.2'}</p>
          <p className="mt-1 text-slate-500 dark:text-slate-300">WiFi {snapshot?.wifiStrength ?? 94}% • Tank {snapshot?.tankLevel ?? 78}%</p>
        </div>
      )}
    </aside>
  )
}

function MobileNav() {
  const location = useLocation()
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/50 bg-[rgba(248,250,248,0.92)] px-3 py-2 backdrop-blur-2xl dark:border-white/10 dark:bg-[rgba(7,17,13,0.94)] lg:hidden">
      <div className="grid grid-cols-5 gap-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-semibold transition',
                active ? 'bg-emerald-600 text-white' : 'text-slate-500 dark:text-slate-300',
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}

export function AppShell() {
  useLiveFeed()
  const notifications = useDeviceStore((state) => state.notifications)
  const snapshot = useDeviceStore((state) => state.liveSnapshot)
  const toggleDarkMode = useDeviceStore((state) => state.toggleDarkMode)
  const darkMode = useDeviceStore((state) => state.darkMode)

  const statusTone = useMemo(() => {
    if (!snapshot) return 'neutral'
    if (snapshot.deviceStatus === 'offline') return 'danger'
    if (snapshot.spraying) return 'warning'
    return 'success'
  }, [snapshot])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute -left-48 top-0 h-128 w-lg rounded-full bg-emerald-200/30 blur-3xl animate-drift" />
      <div className="absolute -right-40 top-36 h-104 w-104 rounded-full bg-green-200/30 blur-3xl animate-drift" />
      <Sidebar />
      <div className="lg:pl-71">
        <TopBar />
        <main className="mx-auto max-w-425 px-4 pb-28 pt-6 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <StatusPill tone={statusTone}>System {snapshot?.deviceStatus ?? 'loading'}</StatusPill>
            <StatusPill tone={snapshot?.spraying ? 'warning' : 'neutral'}>{snapshot?.spraying ? 'Mist active' : 'Mist idle'}</StatusPill>
            <StatusPill tone={darkMode ? 'info' : 'neutral'}>{darkMode ? 'Dark mode active' : 'Light mode active'}</StatusPill>
            <StatusPill tone={notifications.length ? 'warning' : 'success'}>{notifications.length} live notifications</StatusPill>
            <button onClick={toggleDarkMode} className="ml-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white lg:hidden">
              <MoonStar className="h-4 w-4" /> Theme
            </button>
          </div>
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
