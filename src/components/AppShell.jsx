import React from 'react'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import Footer from './Footer'

export default function AppShell({children}){
  return (
    <div className="min-h-screen flex flex-col" style={{backgroundColor:'var(--bg)'}}>
      <TopBar />
      <div className="max-w-7xl mx-auto w-full flex gap-8 px-8 py-8">
        <div className="w-1/5">
          <Sidebar />
        </div>
        <main className="w-4/5">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  )
}
