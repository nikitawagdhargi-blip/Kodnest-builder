import React from 'react'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'

const data = [
  {subject:'DSA', A:75, fullMark:100},
  {subject:'System Design', A:60, fullMark:100},
  {subject:'Communication', A:80, fullMark:100},
  {subject:'Resume', A:85, fullMark:100},
  {subject:'Aptitude', A:70, fullMark:100}
]

export default function RadarWrapper(){
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data} margin={{top:10,right:10,left:10,bottom:10}}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis angle={30} domain={[0,100]} />
        <Radar name="Score" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
      </RadarChart>
    </ResponsiveContainer>
  )
}
