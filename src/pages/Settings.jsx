import { Bell, Moon, Globe, Shield, ChevronRight, LogOut, Smartphone, Info, CreditCard } from 'lucide-react'
import { useState } from 'react'

export default function Settings() {
  const [darkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)
  const [crashReports, setCrashReports] = useState(true)

  const sections = [
    {
      title: 'Projekt',
      items: [
        { label: 'Projektname', value: 'mein-projekt-de', Icon: Globe, action: 'nav' },
        { label: 'Plan', value: 'Spark (Kostenlos)', Icon: CreditCard, action: 'nav' },
        { label: 'Region', value: 'europe-west1', Icon: Globe, action: 'nav' },
      ]
    },
    {
      title: 'App',
      items: [
        { label: 'Erscheinungsbild', value: 'Dunkel', Icon: Moon, action: 'nav' },
        { label: 'Sprache', value: 'Deutsch', Icon: Globe, action: 'nav' },
        { label: 'Gerät', value: 'Android PWA', Icon: Smartphone, action: 'info' },
      ]
    },
    {
      title: 'Benachrichtigungen',
      items: [
        { label: 'Push-Benachrichtigungen', Icon: Bell, action: 'toggle', state: notifications, setState: setNotifications },
        { label: 'Crash-Berichte', Icon: Shield, action: 'toggle', state: crashReports, setState: setCrashReports },
      ]
    },
  ]

  return (
    <div className="space-y-5">
      {/* Profile card */}
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 gradient-orange rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-xl">H</span>
        </div>
        <div className="flex-1">
          <p className="text-white font-semibold">Hannes Zaleschak</p>
          <p className="text-gray-400 text-sm">hannes.zaleschak@gmail.com</p>
          <span className="text-[10px] bg-firebase-amber/20 text-firebase-amber px-2 py-0.5 rounded-full mt-1 inline-block">
            Eigentümer
          </span>
        </div>
      </div>

      {sections.map(section => (
        <div key={section.title}>
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wider px-1 mb-2">{section.title}</p>
          <div className="card divide-y divide-white/5 p-0 overflow-hidden">
            {section.items.map(({ label, value, Icon, action, state, setState }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-3.5 active:bg-white/5 transition-colors">
                <Icon size={18} className="text-firebase-amber flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-white text-sm">{label}</p>
                  {value && <p className="text-gray-500 text-xs">{value}</p>}
                </div>
                {action === 'toggle' && (
                  <button onClick={() => setState(!state)}
                    className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${state ? 'bg-firebase-amber' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${state ? 'left-6' : 'left-1'}`} />
                  </button>
                )}
                {action === 'nav' && <ChevronRight size={16} className="text-gray-600 flex-shrink-0" />}
                {action === 'info' && <Info size={16} className="text-gray-600 flex-shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="card p-0 overflow-hidden">
        <button className="w-full flex items-center gap-3 px-4 py-3.5 text-red-400 active:bg-red-500/10 transition-colors">
          <LogOut size={18} />
          <span className="text-sm font-medium">Abmelden</span>
        </button>
      </div>

      <p className="text-center text-gray-600 text-xs pb-2">Firebase Dashboard v1.0.0 · PWA</p>
    </div>
  )
}
