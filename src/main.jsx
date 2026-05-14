import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Provider from './Provider'
import ErrorBoundary from './ErrorBoundary'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <ErrorBoundary>
      <Provider />
    </ErrorBoundary>
  // </StrictMode>,
)
