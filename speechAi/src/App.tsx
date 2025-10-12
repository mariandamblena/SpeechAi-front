import { useState, useEffect } from 'react'
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/Auth/LoginPage'
import BatchesPage from './pages/Batches/List'
import NewWizard from './pages/Batches/NewWizard'
import JobsPage from './pages/Jobs/List'

const queryClient = new QueryClient()

function App(): JSX.Element {
  const [progress, setProgress] = useState<number>(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => (prevProgress === 100 ? 0 : prevProgress + 1))
    }, 50)

    return () => clearInterval(timer)
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {/* Fixed top nav so it's visible regardless of page-centered landing styles */}
        <div
          style={{
            position: 'fixed',
            top: 12,
            left: 12,
            right: 12,
            display: 'flex',
            gap: 12,
            zIndex: 9999,
          }}
        >
          <a href="/batches" style={{ padding: 8, color: 'white', background: 'rgba(0,0,0,0.2)', borderRadius: 6 }}>
            Batches
          </a>
          <a href="/batches/new" style={{ padding: 8, color: 'white', background: 'rgba(0,0,0,0.2)', borderRadius: 6 }}>
            New Wizard
          </a>
          <a href="/jobs" style={{ padding: 8, color: 'white', background: 'rgba(0,0,0,0.2)', borderRadius: 6 }}>
            Jobs
          </a>
        </div>

        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/batches" element={<BatchesPage />} />
          <Route path="/batches/new" element={<NewWizard />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/" element={<BatchesPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
