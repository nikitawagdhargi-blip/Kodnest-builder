import React from 'react'

export default function ShipPage(){
  // This route should be locked until tests pass in checklist
  const testState = JSON.parse(localStorage.getItem('prp_test_checklist_v1')||'{}')
  const passed = Object.values(testState).filter(Boolean).length
  const all = 10
  if(passed < all) return (
    <div className="p-6">
      <h2 className="font-semibold">Shipping locked</h2>
      <div className="mt-2">Complete all tests before shipping.</div>
    </div>
  )
  return (
    <div className="p-6">Ship page unlocked — all tests passed.</div>
  )
}
