import React, {useState, useEffect} from 'react'
const LS = 'prp_test_checklist_v1'
const tests = [
  {k:'jd_required',t:'JD required validation works',hint:'Try submitting with empty JD'},
  {k:'short_jd',t:'Short JD warning shows for <200 chars',hint:'Paste small JD'},
  {k:'skill_groups',t:'Skills extraction groups correctly',hint:'Analyze sample JD'},
  {k:'round_mapping',t:'Round mapping changes based on company + skills',hint:'Provide company + skills'},
  {k:'score_deterministic',t:'Score calculation is deterministic',hint:'Analyze twice same JD'},
  {k:'skill_toggles',t:'Skill toggles update score live',hint:'Toggle skills on results'},
  {k:'persist_changes',t:'Changes persist after refresh',hint:'Toggle and refresh'},
  {k:'history_save',t:'History saves and loads correctly',hint:'Analyze and open history'},
  {k:'export_copy',t:'Export buttons copy the correct content',hint:'Use export on results page'},
  {k:'no_console',t:'No console errors on core pages',hint:'Open main pages and check console'}
]

export default function TestChecklist(){
  const [state,setState] = useState({})
  useEffect(()=>{ const s = JSON.parse(localStorage.getItem(LS)||'{}'); setState(s) },[])
  function toggle(k){
    const s = {...state, [k]: !state[k]}
    setState(s); localStorage.setItem(LS, JSON.stringify(s))
  }
  const passed = Object.values(state).filter(Boolean).length
  const all = tests.length
  return (
    <div className="p-6">
      <h2 className="font-semibold">Tests Passed: {passed} / {all}</h2>
      {passed<all && <div className="mt-2 text-sm text-red-600">Fix issues before shipping.</div>}
      <ul className="mt-4">
        {tests.map(t=> (
          <li key={t.k} className="flex items-center justify-between border p-3 rounded mb-2">
            <div>
              <div className="font-medium">{t.t}</div>
              <div className="text-sm text-gray-600">How to test: {t.hint}</div>
            </div>
            <div className="flex gap-2 items-center">
              <input type="checkbox" checked={!!state[t.k]} onChange={()=>toggle(t.k)} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <button className="px-3 py-2 border rounded mr-2" onClick={()=>{ localStorage.removeItem(LS); setState({}) }}>Reset checklist</button>
      </div>
    </div>
  )
}
