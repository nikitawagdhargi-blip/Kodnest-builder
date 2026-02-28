import React from 'react'

export default function Footer(){
  return (
    <footer className="w-full border-t bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between text-sm">
        <div>© {new Date().getFullYear()} KodNest</div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2"><input type="checkbox"/> UI Built</div>
          <div className="flex items-center gap-2"><input type="checkbox"/> Logic Working</div>
          <div className="flex items-center gap-2"><input type="checkbox"/> Test Passed</div>
          <div className="flex items-center gap-2"><input type="checkbox"/> Deployed</div>
        </div>
      </div>
    </footer>
  )
}
