import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [progress, setProgress] = useState(0)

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
          <span className="arrow">V</span>
        </button>
      </div>
      <div id="demo-section" className="demo-section">
        {/* Your demo content will go here */}
      </div>
    </>
  );
}

export default App
