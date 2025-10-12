import React from 'react'
import { useBatches } from '../../services/hooks'

export default function BatchesPage() {
  const { data, isLoading } = useBatches(1, 20)

  if (isLoading) return <div style={{ padding: 40, color: 'white' }}>Loading...</div>

  return (
    <div style={{ padding: 40, color: 'white' }}>
      <h2>Batches</h2>
      <ul>
        {(data?.items || []).map((b: any) => (
          <li key={b.batch_id}>{b.name} — {b.status}</li>
        ))}
      </ul>
    </div>
  )
}
