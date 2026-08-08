import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { useDeviceStore } from '@/store/deviceStore'

const queryClient = new QueryClient()

function ThemeBridge() {
  const darkMode = useDeviceStore((state) => state.darkMode)

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeBridge />
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
