import { Bell, Search } from 'lucide-react'
import { useState } from 'react'

const pageTitles = {
  overview: 'Übersicht',
  analytics: 'Analytics',
  database: 'Firestore',
  auth: 'Authentication',
  settings: 'Einstellungen',
}

export default function TopBar({ page, projectName = 'mein-projekt-de' }) {
  const [hasNotif] = useState(true)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 gradient-orange rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">{pageTitles[page]}</p>
            <p className="text-gray-400 text-[11px] leading-tight">{projectName}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 active:bg-white/20 transition-colors">
            <Search size={20} className="text-gray-300" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 active:bg-white/20 transition-colors relative">
            <Bell size={20} className="text-gray-300" />
            {hasNotif && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-firebase-orange rounded-full" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
