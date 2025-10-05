import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { IExoplanet } from '../services/api'

export function DispositionBarChart({ data }: { data: IExoplanet[] }) {
  const counts = data.reduce<Record<string, number>>((acc, item) => {
    acc[item.koi_disposition] = (acc[item.koi_disposition] ?? 0) + 1
    return acc
  }, {})
  const chartData = Object.entries(counts).map(([name, value]) => ({ name, value }))
  return (
    <div className="p-4 rounded border border-zinc-800 bg-zinc-900">
      <h2 className="text-lg font-medium mb-3">Distribuição por Disposição</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="name" stroke="#a1a1aa" />
            <YAxis stroke="#a1a1aa" allowDecimals={false} />
            <Tooltip contentStyle={{ background: '#0a0a0a', border: '1px solid #27272a' }} />
            <Bar dataKey="value" fill="#60a5fa" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


