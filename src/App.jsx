import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Practice from './pages/Practice'
import Assessments from './pages/Assessments'
import Resources from './pages/Resources'
import Profile from './pages/Profile'
import Results from './pages/Results'
import History from './pages/History'
import TestChecklist from './pages/prp/TestChecklist'
import ShipPage from './pages/prp/ShipPage'
import AppShell from './components/AppShell'

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="/dashboard" element={<AppShell><Dashboard/></AppShell>} />
      <Route path="/practice" element={<AppShell><Practice/></AppShell>} />
      <Route path="/assessments" element={<AppShell><Assessments/></AppShell>} />
      <Route path="/resources" element={<AppShell><Resources/></AppShell>} />
      <Route path="/profile" element={<AppShell><Profile/></AppShell>} />
      <Route path="/results/:id?" element={<AppShell><Results/></AppShell>} />
      <Route path="/history" element={<AppShell><History/></AppShell>} />
      <Route path="/prp/07-test" element={<AppShell><TestChecklist/></AppShell>} />
      <Route path="/prp/08-ship" element={<AppShell><ShipPage/></AppShell>} />
      <Route path="*" element={<Navigate to="/" replace/>} />
    </Routes>
  )
}
