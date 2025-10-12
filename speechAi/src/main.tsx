import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Import App (will resolve to App.tsx in this project)
// explicitly point to the TSX App so bundler resolves it
import App from './App.tsx'

if (import.meta.env.DEV) {
  // start MSW only in development using dynamic import so Vite bundles correctly
  import('./mocks/browser')
    .then(({ worker }) => {
      void worker
        .start()
        .then(() => {
          // eslint-disable-next-line no-console
          console.info('MSW worker started')
        })
        .catch((err) => {
          // eslint-disable-next-line no-console
          console.warn('MSW worker failed to start', err)
        })
    })
    .catch((err) => {
      // don't block app startup if MSW fails to load
      // eslint-disable-next-line no-console
      console.warn('MSW worker failed to start', err)
    })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
