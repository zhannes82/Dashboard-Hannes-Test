import { TrendingUp, TrendingDown, Users, Zap, HardDrive, AlertCircle } from 'lucide-react'
import SparkLine from '../components/Charts/SparkLine'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const generateData = (base, variance, count = 7) =>
  Array.from({ length: count }, (_, i) => ({
    value: Math.round(base + (Math.random() - 0.5) * variance),
    day: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][i],
  }))

const weeklyUsers = generateData(1200, 400)
const weeklyReads = generateData(45000, 12000)
const weeklyAuth = generateData(320, 80)

const metrics = [
  {
    label: 'Aktive Nutzer',
    value: '2.847',
    change: '+12,3%',
    up: true,
    color: '#FFA000',
    gradient: 'gradient-orange',
    Icon: Users,
    data: weeklyUsers,
  },
  {
    label: 'DB Lesevorgänge',
    value: '184.2K',
    change: '+8,1%',
    up: true,
    color: '#1E88E5',
    gradient: 'gradient-blue',
    Icon: Zap,
    data: weeklyReads,
  },
  {
    label: 'Auth Events',
    value: '1.293',
    change: '-2,4%',
    up: false,
    color: '#43A047',
    gradient: 'gradient-green',
    Icon: Users,
    data: weeklyAuth,
  },
  {
    label: 'Storage',
    value: '4,7 GB',
    change: '+0,3 GB',
    up: true,
    color: '#8E24AA',
    gradient: 'gradient-purple',
    Icon: HardDrive,
    data: generateData(4700, 200),
  },
]

const alerts = [
  { text: 'Crashlytics: 3 neue Abstürze', time: 'vor 5 Min', type: 'error' },
  { text: 'Performance: Ladezeit gestiegen', time: 'vor 23 Min', type: 'warn' },
  { text: 'Deployment erfolgreich', time: 'vor 1 Std', type: 'ok' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-lg px-3 py-2 text-xs">
        <p className="text-gray-400">{label}</p>
        <p className="text-white font-bold">{payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

export default function Overview() {
  const chartData = weeklyUsers.map((d, i) => ({
    ...d,
    reads: weeklyReads[i].value,
    auth: weeklyAuth[i].value * 3,
  }))

  return (
    <div className="space-y-4">
      {/* Status Banner */}
      <div className="card flex items-center gap-3">
        <div className="status-dot flex-shrink-0" />
        <div>
          <p className="text-white font-medium text-sm">Alle Dienste aktiv</p>
          <p className="text-gray-400 text-xs">Zuletzt geprüft: gerade eben</p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 gap-3">
        {metrics.map(({ label, value, change, up, color, Icon, data }) => (
          <div key={label} className="card space-y-3">
            <div className="flex items-center justify-between">
              <Icon size={16} style={{ color }} />
              <span className={`text-xs font-medium flex items-center gap-0.5 ${up ? 'text-green-400' : 'text-red-400'}`}>
                {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {change}
              </span>
            </div>
            <div>
              <p className="metric-value text-xl">{value}</p>
              <p className="metric-label text-[10px]">{label}</p>
            </div>
            <SparkLine data={data} color={color} height={36} />
          </div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div className="card">
        <p className="text-white font-semibold text-sm mb-4">Wochenübersicht</p>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFA000" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FFA000" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorReads" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1E88E5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#1E88E5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="day" tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#FFA000" strokeWidth={2} fill="url(#colorUsers)" name="Nutzer" />
            <Area type="monotone" dataKey="reads" stroke="#1E88E5" strokeWidth={2} fill="url(#colorReads)" name="Reads" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-firebase-yellow" />
            <span className="text-xs text-gray-400">Nutzer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
            <span className="text-xs text-gray-400">DB Reads</span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="card">
        <p className="text-white font-semibold text-sm mb-3">Letzte Ereignisse</p>
        <div className="space-y-2">
          {alerts.map((a, i) => (
            <div key={i} className="flex items-start gap-3 py-2 border-b border-white/5 last:border-0">
              <AlertCircle size={15} className={
                a.type === 'error' ? 'text-red-400 mt-0.5 flex-shrink-0' :
                a.type === 'warn' ? 'text-yellow-400 mt-0.5 flex-shrink-0' :
                'text-green-400 mt-0.5 flex-shrink-0'
              } />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-200 leading-tight">{a.text}</p>
                <p className="text-xs text-gray-500 mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
