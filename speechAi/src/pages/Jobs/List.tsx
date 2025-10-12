import React, { useEffect, useState } from 'react'

type Job = { _id: string; status: string; attempts: number; contact: any }

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])

  useEffect(() => {
    // initial mock load
    setJobs([{ _id: 'job-1', status: 'pending', attempts: 0, contact: { name: 'Juan' } }])

    function handler(e: any) {
      const payload = e.detail
      setJobs((prev) => [payload, ...prev])
    }

    window.addEventListener('mock-job-event', handler as EventListener)
    const t = setInterval(() => {
      const evt = new CustomEvent('mock-job-event', { detail: { _id: 'job-' + Date.now(), status: 'ongoing', attempts: 0, contact: { name: 'Auto' } } })
      window.dispatchEvent(evt)
    }, 5000)

    return () => {
      window.removeEventListener('mock-job-event', handler as EventListener)
      clearInterval(t)
    }
  }, [])

  return (
    <div style={{ padding: 24, color: 'white' }}>
      <h2>Jobs (mock realtime)</h2>
      <ul>
        {jobs.map((j) => (
          <li key={j._id}>{j._id} — {j.status} — {j.contact.name}</li>
        ))}
      </ul>
    </div>
  )
}
