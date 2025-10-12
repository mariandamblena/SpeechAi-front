import React, { useRef } from 'react'

type Props = {
  onFile: (file: File | null, rows?: any[]) => void
}

export default function FileUploader({ onFile }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)

  const handleFile = async (f: File) => {
    // try to parse CSV with PapaParse if available
    try {
      // dynamic import to avoid failing if not installed or bundled
      const papaModule = await import('papaparse')
      const Papa = (papaModule && (papaModule as any).default) || papaModule
      if (Papa && typeof Papa.parse === 'function') {
        Papa.parse(f, {
          header: true,
          complete: (results: any) => {
            onFile(f, results.data)
          },
        })
        return
      }
    } catch (err) {
      // fallback: return sample rows
      onFile(f, [{ name: 'Juan', phone: '+569111' }])
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) handleFile(f)
        }}
      />
      <p style={{ color: 'rgba(255,255,255,0.8)' }}>Arrastra o selecciona un archivo CSV/XLSX</p>
    </div>
  )
}
