import { Home, BarChart2, Database, Users, Settings } from 'lucide-react'

const tabs = [
  { id: 'overview', label: 'Home', Icon: Home },
  { id: 'analytics', label: 'Analytics', Icon: BarChart2 },
  { id: 'database', label: 'Datenbank', Icon: Database },
  { id: 'auth', label: 'Nutzer', Icon: Users },
  { id: 'settings', label: 'Einst.', Icon: Settings },
]

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 glass z-50"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 8px)' }}>
      <div className="flex justify-around items-center pt-2 pb-1 px-2">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`nav-item flex-1 ${isActive ? 'text-firebase-amber' : 'text-gray-500'}`}
            >
              <div className={`relative p-1.5 rounded-xl transition-all duration-200 ${isActive ? 'bg-firebase-amber/10' : ''}`}>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span className={`text-[10px] font-medium transition-all ${isActive ? 'text-firebase-amber' : 'text-gray-500'}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
