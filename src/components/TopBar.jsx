import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function TopBar(){
  const nav = useNavigate()
  return (
    <header className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">KodNest Premium Build System</div>
        <div className="text-sm text-gray-600">Step 1 / 4</div>
        <div className="text-sm px-3 py-1 border rounded">Not Started</div>
      </div>
    </header>
  )
}
