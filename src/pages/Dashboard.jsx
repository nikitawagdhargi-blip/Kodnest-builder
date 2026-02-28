import React from 'react'
import ProgressCircle from '../widgets/ProgressCircle'
import RadarWrapper from '../widgets/RadarWrapper'

export default function Dashboard(){
  return (
    <div className="p-6">
      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <ProgressCircle value={72} />
          <div className="mt-3">Readiness Score</div>
        </div>

        <div className="card">
          <h3 className="font-semibold">Skill Breakdown</h3>
          <div style={{height:300}} className="mt-4"><RadarWrapper/></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mt-6">
        <div className="card">
          <div className="font-semibold">Continue Practice</div>
          <div className="mt-2">Dynamic Programming</div>
          <div className="w-full bg-gray-200 h-3 rounded mt-3"><div style={{width:'30%'}} className="bg-prp-primary h-3 rounded"/></div>
          <button className="mt-3 px-3 py-2 bg-prp-accent text-white rounded">Continue</button>
        </div>
        <div className="card">
          <div className="font-semibold">Weekly Goals</div>
          <div className="mt-2">Problems Solved: 12/20 this week</div>
          <div className="w-full bg-gray-200 h-3 rounded mt-3"><div style={{width:'60%'}} className="bg-prp-primary h-3 rounded"/></div>
          <div className="mt-3 flex gap-2">
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=> <div key={d} className={`w-8 h-8 rounded-full flex items-center justify-center ${i<4? 'bg-prp-primary text-white':'bg-gray-200'}`}>{d[0]}</div>)}
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <h4 className="font-semibold">Upcoming Assessments</h4>
        <ul className="mt-3">
          <li>DSA Mock Test — Tomorrow, 10:00 AM</li>
          <li>System Design Review — Wed, 2:00 PM</li>
          <li>HR Interview Prep — Friday, 11:00 AM</li>
        </ul>
      </div>
    </div>
  )
}
