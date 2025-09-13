import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [progress, setProgress] = useState(0)
  const [hoveredButton, setHoveredButton] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress === 100) return 0
        return prevProgress + 1
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  const scrollToDemo = () => {
    document.getElementById('demo-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="container">
        <img src="/src/images/logo.svg" className="logo" alt="Speech AI logo" />
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}>
            <span className="progress-label">WORKING</span>
          </div>
          <span className="progress-text">{progress}%</span>
        </div>
        <button className="arrow-button" onClick={scrollToDemo}>
          <span className="arrow-text">Probá la versión demo</span>
          <span className="arrow">↓</span>
        </button>
      </div>
      <div id="demo-section" className="demo-section">
        <div className="feature-container">
          <div className="feature-grid">
            <button 
              className="feature-button"
              onMouseEnter={() => setHoveredButton('data')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" className="icon-svg">
                  <path d="M20 4V16H8V4H20ZM20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 11.67L13.19 13.93L15.67 10.83L19 15H9L11.5 11.67ZM2 6V20C2 21.1 2.9 22 4 22H18V20H4V6H2Z" />
                </svg>
              </div>
              <span className="feature-title">Carga de datos</span>
              {hoveredButton === 'data' && (
                <div className="feature-description-tooltip">
                  Importá y gestioná tu base de contactos
                </div>
              )}
            </button>
            <button 
              className="feature-button"
              onMouseEnter={() => setHoveredButton('config')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" className="icon-svg">
                  <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
                </svg>
              </div>
              <span className="feature-title">Configuración de llamadas</span>
              {hoveredButton === 'config' && (
                <div className="feature-description-tooltip">
                  Personalizá el flujo y script de las llamadas
                </div>
              )}
            </button>
            <button 
              className="feature-button"
              onMouseEnter={() => setHoveredButton('play')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" className="icon-svg">
                  <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18c.62-.39.62-1.29 0-1.69L9.54 5.98C8.87 5.55 8 6.03 8 6.82z"/>
                </svg>
              </div>
              <span className="feature-title">Play de llamadas</span>
              {hoveredButton === 'play' && (
                <div className="feature-description-tooltip">
                  Iniciá y monitoreá las llamadas en tiempo real
                </div>
              )}
            </button>
            <button 
              className="feature-button"
              onMouseEnter={() => setHoveredButton('analysis')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" className="icon-svg">
                  <path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/>
                </svg>
              </div>
              <span className="feature-title">Análisis</span>
              {hoveredButton === 'analysis' && (
                <div className="feature-description-tooltip">
                  Visualizá métricas y resultados de gestión
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App