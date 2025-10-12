import React from 'react'

type Props = {
  rows: any[]
}

export default function ContactsTable({ rows }: Props) {
  return (
    <table style={{ width: '100%', color: 'white', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {rows[0] && Object.keys(rows[0]).map((k) => <th key={k} style={{ textAlign: 'left', padding: 8 }}>{k}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {Object.keys(rows[0]).map((k) => <td key={k} style={{ padding: 8 }}>{r[k]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
