import { Suspense, lazy, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'

const AppShell = lazy(() => import('@/components/layout').then((module) => ({ default: module.AppShell })))
const LandingPage = lazy(() => import('@/pages/LandingPage').then((module) => ({ default: module.LandingPage })))
const AuthPage = lazy(() => import('@/pages/AuthPage').then((module) => ({ default: module.AuthPage })))
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const ControlPage = lazy(() => import('@/pages/ControlPage').then((module) => ({ default: module.ControlPage })))
const AnalyticsPage = lazy(() => import('@/pages/AnalyticsPage').then((module) => ({ default: module.AnalyticsPage })))
const HistoryPage = lazy(() => import('@/pages/HistoryPage').then((module) => ({ default: module.HistoryPage })))
const SettingsPage = lazy(() => import('@/pages/SettingsPage').then((module) => ({ default: module.SettingsPage })))

function RouteMotion({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function App() {
  return (
    <AnimatePresence mode="wait">
      <Suspense
        fallback={
          <div className="grid min-h-screen place-items-center px-6 text-center">
            <div className="glass-panel rounded-[28px] px-8 py-10 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
              <div className="mx-auto h-14 w-14 animate-pulse rounded-full bg-emerald-500/20" />
              <p className="text-display mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Loading BreatheIQ</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Preparing the dashboard modules and premium control surface.</p>
            </div>
          </div>
        }
      >
        <Routes>
          <Route
            path="/"
            element={
              <RouteMotion>
                <LandingPage />
              </RouteMotion>
            }
          />
          <Route
            path="/auth"
            element={
              <RouteMotion>
                <AuthPage />
              </RouteMotion>
            }
          />
          <Route path="/app" element={<AppShell />}>
            <Route
              index
              element={
                <RouteMotion>
                  <DashboardPage />
                </RouteMotion>
              }
            />
            <Route
              path="control"
              element={
                <RouteMotion>
                  <ControlPage />
                </RouteMotion>
              }
            />
            <Route
              path="analytics"
              element={
                <RouteMotion>
                  <AnalyticsPage />
                </RouteMotion>
              }
            />
            <Route
              path="history"
              element={
                <RouteMotion>
                  <HistoryPage />
                </RouteMotion>
              }
            />
            <Route
              path="settings"
              element={
                <RouteMotion>
                  <SettingsPage />
                </RouteMotion>
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default App
