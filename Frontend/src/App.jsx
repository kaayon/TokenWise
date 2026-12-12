import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { PreferencesProvider } from './context/PreferencesContext'
import { WorkloadProvider } from './context/WorkloadContext'
import { AppRoutes } from './routes/AppRoutes'

export function App() {
  return (
    <BrowserRouter>
      <PreferencesProvider>
        <WorkloadProvider>
          <AppRoutes />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                fontFamily: 'Inter, sans-serif',
                fontSize: '13px',
                border: '1px solid #E2E8F0',
              },
            }}
          />
        </WorkloadProvider>
      </PreferencesProvider>
    </BrowserRouter>
  )
}

export default App
