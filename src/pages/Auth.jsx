import { useState } from 'react'
import { Mail, Smartphone, Github, Chrome, Shield, UserCheck, UserX, Search } from 'lucide-react'

const providers = [
  { name: 'E-Mail/Passwort', Icon: Mail, active: true, users: 2103 },
  { name: 'Google', Icon: Chrome, active: true, users: 641 },
  { name: 'GitHub', Icon: Github, active: false, users: 0 },
  { name: 'Telefon', Icon: Smartphone, active: true, users: 103 },
]

const users = [
  { uid: 'a1b2c3', email: 'anna.schmidt@mail.de', provider: 'google', created: '15.06.2026', status: 'active' },
  { uid: 'd4e5f6', email: 'max.mueller@mail.de', provider: 'email', created: '14.06.2026', status: 'active' },
  { uid: 'g7h8i9', email: 'lena.bauer@mail.de', provider: 'email', created: '12.06.2026', status: 'disabled' },
  { uid: 'j1k2l3', email: 'peter.klein@mail.de', provider: 'phone', created: '10.06.2026', status: 'active' },
  { uid: 'm4n5o6', email: 'sara.weiss@mail.de', provider: 'google', created: '09.06.2026', status: 'active' },
]

export default function Auth() {
  const [tab, setTab] = useState('users')
  const [search, setSearch] = useState('')

  const filtered = users.filter(u =>
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.uid.includes(search)
  )

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Gesamt', value: '2.847', Icon: UserCheck },
          { label: 'Aktiv (30T)', value: '1.293', Icon: Shield },
          { label: 'Gesperrt', value: '14', Icon: UserX },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="card text-center py-3">
            <Icon size={16} className="text-firebase-amber mx-auto mb-1" />
            <p className="text-white font-bold text-base">{value}</p>
            <p className="text-gray-400 text-[10px] mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-firebase-card rounded-xl p-1">
        {['users', 'providers'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              tab === t ? 'bg-firebase-amber/20 text-firebase-amber' : 'text-gray-500'
            }`}>
            {t === 'users' ? 'Nutzer' : 'Anbieter'}
          </button>
        ))}
      </div>

      {tab === 'users' && (
        <div className="space-y-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-firebase-card rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:ring-1 focus:ring-firebase-amber/50"
              placeholder="E-Mail oder UID suchen..."
            />
          </div>
          <div className="space-y-2">
            {filtered.map(u => (
              <div key={u.uid} className="card flex items-center gap-3">
                <div className="w-9 h-9 rounded-full gradient-orange flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{u.email[0].toUpperCase()}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm truncate">{u.email}</p>
                  <p className="text-gray-500 text-[10px] font-mono">{u.uid} · {u.created}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full flex-shrink-0 ${
                  u.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {u.status === 'active' ? 'Aktiv' : 'Gesperrt'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'providers' && (
        <div className="space-y-2">
          {providers.map(({ name, Icon, active, users: cnt }) => (
            <div key={name} className="card flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                active ? 'bg-firebase-amber/15' : 'bg-white/5'
              }`}>
                <Icon size={18} className={active ? 'text-firebase-amber' : 'text-gray-600'} />
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{name}</p>
                <p className="text-gray-500 text-xs">{cnt > 0 ? `${cnt.toLocaleString()} Nutzer` : 'Nicht aktiviert'}</p>
              </div>
              <div className={`w-11 h-6 rounded-full transition-colors relative ${active ? 'bg-firebase-amber' : 'bg-gray-700'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${active ? 'left-6' : 'left-1'}`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
