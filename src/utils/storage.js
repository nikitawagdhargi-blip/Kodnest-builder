const LS_KEY = 'prp_history_v1'
export function loadHistory(){
  try{
    const raw = localStorage.getItem(LS_KEY)
    if(!raw) return []
    const parsed = JSON.parse(raw)
    if(!Array.isArray(parsed)) return []
    return parsed
  }catch(e){
    console.error('Failed to load history',e)
    return []
  }
}

export function saveHistory(entry){
  const all = loadHistory()
  all.unshift(entry)
  localStorage.setItem(LS_KEY, JSON.stringify(all))
}

export function updateHistoryEntry(id, patch){
  const all = loadHistory()
  const idx = all.findIndex(e=>e.id===id)
  if(idx===-1) return
  all[idx] = {...all[idx], ...patch}
  localStorage.setItem(LS_KEY, JSON.stringify(all))
}

export function clearHistory(){
  localStorage.removeItem(LS_KEY)
}
