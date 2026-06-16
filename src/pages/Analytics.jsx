import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'

const daily = [
  { name: 'Mo', events: 4200, sessions: 1800 },
  { name: 'Di', events: 5100, sessions: 2100 },
  { name: 'Mi', events: 4800, sessions: 1950 },
  { name: 'Do', events: 6200, sessions: 2600 },
  { name: 'Fr', events: 7100, sessions: 3100 },
  { name: 'Sa', events: 5400, sessions: 2300 },
  { name: 'So', events: 3900, sessions: 1600 },
]

const platforms = [
  { name: 'Android', value: 68, color: '#4CAF50' },
  { name: 'iOS', value: 24, color: '#2196F3' },
  { name: 'Web', value: 8, color: '#FF9800' },
]

const topEvents = [
  { name: 'screen_view', count: '24.1K' },
  { name: 'user_engagement', count: '18.7K' },
  { name: 'purchase', count: '3.2K' },
  { name: 'login', count: '2.9K' },
  { name: 'search', count: '1.8K' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-lg px-3 py-2 text-xs">
        <p className="text-gray-400 mb-1">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.fill || p.color }} className="font-medium">
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Analytics() {
  return (
    <div className="space-y-4">
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Events / Tag', value: '36.7K' },
          { label: 'Ø Sitzungsdauer', value: '4m 23s' },
          { label: 'Conversion', value: '3,8%' },
        ].map(({ label, value }) => (
          <div key={label} className="card text-center py-3">
            <p className="text-white font-bold text-lg">{value}</p>
            <p className="text-gray-400 text-[10px] leading-tight mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Events & Sessions Chart */}
      <div className="card">
        <p className="text-white font-semibold text-sm mb-4">Events & Sitzungen</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={daily} barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="events" fill="#FFA000" radius={[4, 4, 0, 0]} name="Events" />
            <Bar dataKey="sessions" fill="#1E88E5" radius={[4, 4, 0, 0]} name="Sitzungen" />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-firebase-yellow" />
            <span className="text-xs text-gray-400">Events</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-blue-400" />
            <span className="text-xs text-gray-400">Sitzungen</span>
          </div>
        </div>
      </div>

      {/* Platform split + top events */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card">
          <p className="text-white font-semibold text-sm mb-3">Plattform</p>
          <PieChart width={130} height={130} style={{ margin: 'auto' }}>
            <Pie data={platforms} cx={60} cy={60} innerRadius={35} outerRadius={55} dataKey="value" strokeWidth={0}>
              {platforms.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
          <div className="space-y-1.5 mt-2">
            {platforms.map(p => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
                  <span className="text-xs text-gray-400">{p.name}</span>
                </div>
                <span className="text-xs text-white font-medium">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <p className="text-white font-semibold text-sm mb-3">Top Events</p>
          <div className="space-y-2">
            {topEvents.map((e, i) => (
              <div key={e.name} className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-300 truncate">{e.name}</p>
                </div>
                <span className="text-xs text-firebase-amber font-medium">{e.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
