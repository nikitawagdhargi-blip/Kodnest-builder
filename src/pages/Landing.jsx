import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import analyzeJD from '../utils/analyze'
import { saveHistory } from '../utils/storage'

export default function Landing(){
  const [company,setCompany] = useState('')
  const [role,setRole] = useState('')
  const [jd,setJd] = useState('')
  const [warning,setWarning] = useState('')
  const nav = useNavigate()

  function onAnalyze(){
    if(!jd.trim()){ setWarning('JD is required'); return }
    if(jd.length < 200) setWarning('This JD is too short to analyze deeply. Paste full JD for better output.')
    const result = analyzeJD({company,role,jdText: jd})
    saveHistory(result)
    nav('/results/' + result.id)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{backgroundColor:'var(--bg)'}}>
      <div className="max-w-4xl w-full bg-white rounded p-8">
        <header className="serif-head text-3xl">Ace Your Placement</header>
        <p className="mt-2 text-gray-600">Practice, assess, and prepare for your dream job</p>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <input placeholder="Company (optional)" value={company} onChange={e=>setCompany(e.target.value)} className="border p-3 rounded" />
          <input placeholder="Role (optional)" value={role} onChange={e=>setRole(e.target.value)} className="border p-3 rounded" />
        </div>
        <textarea placeholder="Paste JD here" value={jd} onChange={e=>setJd(e.target.value)} className="w-full mt-4 border p-3 rounded min-h-[160px]" />
        {warning && <div className="mt-2 text-sm text-amber-700">{warning}</div>}
        <div className="mt-6 flex gap-4">
          <button className="px-4 py-2 bg-prp-primary text-white rounded" onClick={()=>nav('/dashboard')}>Get Started</button>
          <button className="px-4 py-2 border rounded" onClick={onAnalyze}>Analyze JD</button>
        </div>
        <section className="mt-8">
          <h3 className="font-semibold">Features</h3>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="card">
              <div className="font-semibold">Practice Problems</div>
              <div className="muted text-sm mt-2">Curated coding exercises</div>
            </div>
            <div className="card">
              <div className="font-semibold">Mock Interviews</div>
              <div className="muted text-sm mt-2">Live and recorded practice</div>
            </div>
            <div className="card">
              <div className="font-semibold">Track Progress</div>
              <div className="muted text-sm mt-2">Visualize readiness</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
