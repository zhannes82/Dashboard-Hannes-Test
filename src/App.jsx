import { useState } from 'react'
import TopBar from './components/Layout/TopBar'
import BottomNav from './components/Layout/BottomNav'
import Overview from './pages/Overview'
import Analytics from './pages/Analytics'
import Database from './pages/Database'
import Auth from './pages/Auth'
import Settings from './pages/Settings'

const pages = {
  overview: Overview,
  analytics: Analytics,
  database: Database,
  auth: Auth,
  settings: Settings,
}

export default function App() {
  const [page, setPage] = useState('overview')
  const PageComponent = pages[page]

  return (
    <div className="min-h-screen bg-firebase-dark text-white">
      <TopBar page={page} />

      <main
        className="px-4 pb-28 scrollbar-hide overflow-y-auto"
        style={{
          paddingTop: 'calc(env(safe-area-inset-top) + 68px)',
          minHeight: '100dvh',
        }}
      >
        <PageComponent />
      </main>

      <BottomNav active={page} onNavigate={setPage} />
    </div>
  )
}
