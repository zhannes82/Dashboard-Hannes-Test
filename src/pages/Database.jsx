import { useState } from 'react'
import { ChevronRight, Folder, File, Plus, Search, RefreshCw } from 'lucide-react'

const collections = [
  {
    name: 'users',
    count: 2847,
    docs: [
      { id: 'usr_a1b2c3', fields: { name: 'Anna Schmidt', email: 'anna@mail.de', role: 'admin' } },
      { id: 'usr_d4e5f6', fields: { name: 'Max Müller', email: 'max@mail.de', role: 'user' } },
      { id: 'usr_g7h8i9', fields: { name: 'Lena Bauer', email: 'lena@mail.de', role: 'user' } },
    ]
  },
  {
    name: 'products',
    count: 183,
    docs: [
      { id: 'prd_x1y2z3', fields: { name: 'Dashboard Pro', price: 49.99, stock: 250 } },
      { id: 'prd_a4b5c6', fields: { name: 'Analytics Plus', price: 29.99, stock: 999 } },
    ]
  },
  {
    name: 'orders',
    count: 5621,
    docs: [
      { id: 'ord_20240101', fields: { userId: 'usr_a1b2c3', total: 49.99, status: 'completed' } },
    ]
  },
]

export default function Database() {
  const [selectedCollection, setSelectedCollection] = useState(null)
  const [selectedDoc, setSelectedDoc] = useState(null)

  if (selectedDoc) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedDoc(null)}
            className="text-firebase-amber text-sm font-medium flex items-center gap-1">
            ← Zurück
          </button>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400 text-sm truncate">{selectedDoc.id}</span>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <File size={16} className="text-firebase-amber" />
            <p className="text-white font-semibold text-sm font-mono truncate">{selectedDoc.id}</p>
          </div>
          <div className="space-y-3">
            {Object.entries(selectedDoc.fields).map(([key, val]) => (
              <div key={key} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <p className="text-firebase-amber text-xs font-mono mb-1">{key}</p>
                <div className="flex items-center justify-between">
                  <p className="text-white text-sm font-mono">{String(val)}</p>
                  <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded">
                    {typeof val}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full card flex items-center justify-center gap-2 text-firebase-amber font-medium text-sm py-3">
          <Plus size={16} />
          Feld hinzufügen
        </button>
      </div>
    )
  }

  if (selectedCollection) {
    const col = collections.find(c => c.name === selectedCollection)
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedCollection(null)}
            className="text-firebase-amber text-sm font-medium">
            ← Zurück
          </button>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400 text-sm">{selectedCollection}</span>
        </div>

        <div className="card flex items-center justify-between">
          <div>
            <p className="text-white font-semibold">{col.count.toLocaleString()}</p>
            <p className="text-gray-400 text-xs">Dokumente in {col.name}</p>
          </div>
          <button className="flex items-center gap-1.5 text-firebase-amber text-sm font-medium">
            <RefreshCw size={14} /> Sync
          </button>
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            className="w-full bg-firebase-card rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:ring-1 focus:ring-firebase-amber/50"
            placeholder="Dokument suchen..."
          />
        </div>

        <div className="space-y-2">
          {col.docs.map(doc => (
            <button key={doc.id} onClick={() => setSelectedDoc(doc)}
              className="card w-full flex items-center gap-3 text-left active:scale-98 transition-transform">
              <File size={16} className="text-firebase-amber flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-mono truncate">{doc.id}</p>
                <p className="text-gray-500 text-xs mt-0.5">
                  {Object.keys(doc.fields).join(', ')}
                </p>
              </div>
              <ChevronRight size={16} className="text-gray-600 flex-shrink-0" />
            </button>
          ))}
        </div>

        <button className="w-full card flex items-center justify-center gap-2 text-firebase-amber font-medium text-sm py-3">
          <Plus size={16} />
          Dokument hinzufügen
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="card">
        <div className="flex items-center justify-between mb-1">
          <p className="text-white font-semibold text-sm">Firestore Datenbank</p>
          <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Aktiv</span>
        </div>
        <p className="text-gray-400 text-xs">3 Sammlungen · 8.651 Dokumente</p>
      </div>

      <div className="space-y-2">
        {collections.map(col => (
          <button key={col.name} onClick={() => setSelectedCollection(col.name)}
            className="card w-full flex items-center gap-3 text-left active:scale-98 transition-transform">
            <Folder size={18} className="text-firebase-yellow flex-shrink-0" />
            <div className="flex-1">
              <p className="text-white font-medium text-sm">{col.name}</p>
              <p className="text-gray-500 text-xs">{col.count.toLocaleString()} Dokumente</p>
            </div>
            <ChevronRight size={16} className="text-gray-600" />
          </button>
        ))}
      </div>

      <button className="w-full card flex items-center justify-center gap-2 text-firebase-amber font-medium text-sm py-3">
        <Plus size={16} />
        Sammlung hinzufügen
      </button>
    </div>
  )
}
