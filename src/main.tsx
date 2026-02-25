import 'react-lazy-load-image-component/src/effects/blur.css'
import './index.css'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { HelmetProvider } from 'react-helmet-async'
import { ErrorBoundary } from 'react-error-boundary'
import { StateMachineProvider } from 'little-state-machine'
import { ThemeProvider } from '@/components/theme-provider'
import { littleMachineStore } from '@/lib/littleMachine.tsx'
import CustomErrorBoundary from './components/error-boundary/CustomErrorBoundary.tsx'
import App from './App.tsx'
const queryClient = new QueryClient()

const errorHandler = (error: Error, stackTrace: React.ErrorInfo) => {
  console.error(error, stackTrace)
}

// Production-only: Hide React version
if (import.meta.env.PROD) {
  // Disable React DevTools
  if (typeof window !== 'undefined') {
    const noop = () => undefined
    const DEV_TOOLS = window.__REACT_DEVTOOLS_GLOBAL_HOOK__

    if (typeof DEV_TOOLS === 'object') {
      for (const prop in DEV_TOOLS) {
        if (typeof DEV_TOOLS[prop] === 'function') {
          DEV_TOOLS[prop] = noop
        } else {
          DEV_TOOLS[prop] = null
        }
      }
    }
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ErrorBoundary
    FallbackComponent={({ error }) => <CustomErrorBoundary error={error} />}
    onError={(error, stackTrace) => errorHandler(error, stackTrace)}
  >
    {/* @ts-ignore */}
    <StateMachineProvider createStore={littleMachineStore}>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <ThemeProvider defaultTheme='light' storageKey='vite-ui-theme'>
              <App />
            </ThemeProvider>
          </BrowserRouter>
          {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
      </HelmetProvider>
    </StateMachineProvider>
  </ErrorBoundary>
)
