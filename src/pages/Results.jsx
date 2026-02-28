import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import { loadHistory, updateHistoryEntry } from '../utils/storage'

function copyText(text){ navigator.clipboard?.writeText(text) }

export default function Results(){
  const {id} = useParams()
  const [entry,setEntry] = useState(null)

  useEffect(()=>{
    const all = loadHistory()
    const pick = id ? all.find(e=>e.id===id) : all[0]
    if(!pick){ setEntry(null); return }
    setEntry(pick)
  },[id])

  function toggleSkill(skill){
    const map = {...entry.skillConfidenceMap}
    map[skill] = map[skill]==='know' ? 'practice' : 'know'
    const knows = Object.values(map).filter(v=>v==='know').length
    const practices = Object.values(map).filter(v=>v==='practice').length
    let final = entry.baseScore + (knows*2) - (practices*2)
    final = Math.max(0, Math.min(100, final))
    const updated = {...entry, skillConfidenceMap:map, finalScore: final, updatedAt: new Date().toISOString()}
    setEntry(updated)
    updateHistoryEntry(entry.id, updated)
  }

  if(!entry) return <div className="p-8">No analysis found.</div>

  const skills = Object.entries(entry.extractedSkills).flatMap(([cat,arr])=>arr.map(s=>({cat,s})))
  const weak = Object.keys(entry.skillConfidenceMap).filter(k=>entry.skillConfidenceMap[k]==='practice').slice(0,3)

  return (
    <div className="p-6 grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <div className="card">
          <h3 className="font-semibold">Key skills extracted</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map(k=>{
              const state = entry.skillConfidenceMap[k.s] || 'practice'
              return (
                <button key={k.s} onClick={()=>toggleSkill(k.s)} className={`px-3 py-1 border rounded ${state==='know'? 'bg-prp-accent text-white':'bg-white'}`}>
                  {k.s} — {state==='know'? 'I know this':'Need practice'}
                </button>
              )
            })}
          </div>
        </div>

        <div className="card mt-4">
          <h4 className="font-semibold">Round-wise preparation checklist</h4>
          <div className="mt-3">
            {entry.checklist.map(r=> (
              <div key={r.roundTitle} className="mb-3">
                <div className="font-medium">{r.roundTitle}</div>
                <ul className="list-disc ml-6 text-sm mt-1">
                  {r.items.map(it=> <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="card mt-4">
          <h4 className="font-semibold">Company Intel</h4>
          <div className="mt-2 text-sm">{entry.company || 'No company provided'}</div>
          <div className="mt-2 text-xs text-gray-600">Demo Mode: Company intel generated heuristically.</div>
        </div>
      </div>

      <aside className="col-span-1">
        <div className="card">
          <div className="text-xl font-semibold">Readiness: {entry.finalScore}</div>
          <div className="mt-4">
            <button className="w-full px-3 py-2 bg-prp-primary text-white rounded mb-2" onClick={()=>copyText(entry.plan7Days.map(d=>`${d.day}: ${d.focus} - ${d.tasks.join(', ')}`).join('\n'))}>Copy 7-day plan</button>
            <button className="w-full px-3 py-2 border rounded mb-2" onClick={()=>copyText(entry.checklist.map(r=>r.roundTitle+'\n'+r.items.join('\n')).join('\n\n'))}>Copy round checklist</button>
            <button className="w-full px-3 py-2 border rounded mb-2" onClick={()=>copyText(entry.questions.join('\n'))}>Copy 10 questions</button>
            <button className="w-full px-3 py-2 border rounded" onClick={()=>{
              const blob = new Blob([JSON.stringify(entry,null,2)],{type:'text/plain'})
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a'); a.href = url; a.download = `${entry.company||'analysis'}.txt`; a.click(); URL.revokeObjectURL(url)
            }}>Download as TXT</button>
          </div>
        </div>

        <div className="card mt-4">
          <div className="font-semibold">Action Next</div>
          <div className="mt-2 text-sm">Top weak skills:</div>
          <ul className="mt-2 ml-4">
            {weak.length? weak.map(w=> <li key={w}>{w}</li>) : <li>None</li>}
          </ul>
          <button className="mt-4 w-full px-3 py-2 bg-prp-accent text-white rounded">Start Day 1 plan now.</button>
        </div>
      </aside>
    </div>
  )
}
