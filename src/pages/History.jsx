import React from 'react'
import { loadHistory } from '../utils/storage'
import { Link } from 'react-router-dom'

export default function History(){
  const all = loadHistory()
  if(all.length===0) return <div className="p-8">No saved analyses yet.</div>
  return (
    <div className="p-6">
      <h2 className="font-semibold">Analysis History</h2>
      <ul className="mt-4">
        {all.map(e=> (
          <li key={e.id} className="border p-3 rounded mb-2 flex justify-between items-center">
            <div>
              <div className="font-medium">{e.company || 'Unknown Company'} — {e.role || 'Role'}</div>
              <div className="text-sm text-gray-600">{new Date(e.createdAt).toLocaleString()}</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{e.finalScore}</div>
              <Link className="ml-4 text-sm text-prp-primary" to={`/results/${e.id}`}>Open</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
