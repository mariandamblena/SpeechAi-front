import React, { useState } from 'react'

type Props = {
  columns: string[]
  sampleRows: Record<string, any>[]
  requiredFields?: string[]
  onConfirm: (mappings: Record<string, string>) => void
}

export default function ColumnMapper({ columns, sampleRows, requiredFields = ['phone'], onConfirm }: Props) {
  const [mappings, setMappings] = useState<Record<string, string>>({})

  return (
    <div style={{ padding: 16 }}>
      <h3 style={{ color: 'white' }}>Mapear columnas</h3>
      <div style={{ display: 'flex', gap: 12 }}>
        <div>
          {columns.map((col) => (
            <div key={col} style={{ marginBottom: 8 }}>
              <label style={{ color: 'white' }}>{col}</label>
              <select
                value={mappings[col] || ''}
                onChange={(e) => setMappings({ ...mappings, [col]: e.target.value })}
              >
                <option value="">-- seleccionar --</option>
                <option value="phone">phone</option>
                <option value="name">name</option>
                <option value="email">email</option>
                <option value="skip">skip</option>
              </select>
            </div>
          ))}
        </div>
        <div style={{ color: 'white' }}>
          <h4>Preview</h4>
          <pre style={{ maxHeight: 200, overflow: 'auto' }}>{JSON.stringify(sampleRows.slice(0, 5), null, 2)}</pre>
        </div>
      </div>
      <button
        onClick={() => onConfirm(mappings)}
        style={{ marginTop: 12, padding: '8px 16px' }}
      >Confirmar mapping</button>
    </div>
  )
}
