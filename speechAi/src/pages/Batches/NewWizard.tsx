import React, { useState } from 'react'
import FileUploader from '../../components/FileUploader'
import ColumnMapper from '../../components/ColumnMapper'
import ContactsTable from '../../components/ContactsTable'
import { api } from '../../services/api'
import { Link } from 'react-router-dom'

export default function NewWizard() {
  const [step, setStep] = useState(0)
  const [file, setFile] = useState<File | null>(null)
  const [sampleRows, setSampleRows] = useState<any[]>([])
  const [columns, setColumns] = useState<string[]>([])
  const [mappings, setMappings] = useState<Record<string, string>>({})

  const uploadFile = async (f: File | null, rows?: any[]) => {
    setFile(f)
    if (rows && rows.length) {
      setSampleRows(rows)
      setColumns(Object.keys(rows[0]))
      setStep(1)
      return
    }
    // fallback sample
    const sample = [{ name: 'Juan', phone: '+569111' }, { name: 'Ana', phone: '+569222' }]
    setSampleRows(sample)
    setColumns(Object.keys(sample[0]))
    setStep(1)
  }

  const confirmMappings = (m: Record<string, string>) => {
    setMappings(m)
    setStep(2)
  }

  const createBatch = async () => {
    const payload = { name: 'Demo batch', mappings, contacts_preview: sampleRows }
    await api.post('/api/batches', payload)
    alert('Batch creado (mock)')
  }

  return (
    <div style={{ padding: 24, color: 'white' }}>
      <h2>Crear nueva campaña (wizard)</h2>
      {step === 0 && <FileUploader onFile={uploadFile} />}
      {step === 1 && <ColumnMapper columns={columns} sampleRows={sampleRows} onConfirm={confirmMappings} />}
      {step === 2 && (
        <div>
          <h3>Preview</h3>
          <ContactsTable rows={sampleRows} />
          <div style={{ marginTop: 12 }}>
            <button onClick={createBatch}>Crear batch</button>
            <Link to="/batches" style={{ marginLeft: 12 }}>Volver a batches</Link>
          </div>
        </div>
      )}
    </div>
  )
}
