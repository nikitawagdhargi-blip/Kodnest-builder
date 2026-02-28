import React from 'react'

export default function ProgressCircle({value=0,size=160}){
  const r = 52
  const c = 2*Math.PI*r
  const pct = Math.max(0, Math.min(100, value))
  const dash = `${(pct/100)*c} ${c}`
  return (
    <div className="flex items-center justify-center flex-col">
      <svg width={size} height={size} viewBox="0 0 120 120">
        <g transform="translate(60,60)">
          <circle r={r} stroke="#eee" strokeWidth="10" fill="none" />
          <circle r={r} stroke="var(--prp-primary, hsl(245,58%,51%))" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={dash} transform="rotate(-90)" />
          <text x="0" y="6" textAnchor="middle" fontSize="18" fontWeight="700">{value}</text>
        </g>
      </svg>
    </div>
  )
}
