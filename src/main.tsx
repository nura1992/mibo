import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { registerPWA } from './lib/pwa'
import ErrorBoundary from './components/ErrorBoundary'
import { StoreProvider } from './lib/store'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary><StoreProvider><App /></StoreProvider></ErrorBoundary>
  </React.StrictMode>,
)

registerPWA()
performance.mark('app-mounted')
