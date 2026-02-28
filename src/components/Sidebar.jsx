import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Code, Monitor, Book, User } from 'lucide-react'

const items = [
  {to:'/dashboard',label:'Dashboard',icon:<Home size={16}/>},
  {to:'/practice',label:'Practice',icon:<Code size={16}/>},
  {to:'/assessments',label:'Assessments',icon:<Monitor size={16}/>},
  {to:'/resources',label:'Resources',icon:<Book size={16}/>},
  {to:'/profile',label:'Profile',icon:<User size={16}/>}
]

export default function Sidebar(){
  return (
    <nav className="flex flex-col gap-3 sticky top-24">
      {items.map(i=> (
        <NavLink key={i.to} to={i.to} className={({isActive})=>`flex items-center gap-3 px-3 py-2 rounded ${isActive? 'bg-prp-primary text-white': 'text-gray-700'}`}>
          <span>{i.icon}</span>
          <span>{i.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
