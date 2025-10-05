import { ResponsiveContainer, ScatterChart, CartesianGrid, XAxis, YAxis, ZAxis, Tooltip, Scatter, Legend } from 'recharts'
import type { IExoplanet } from '../services/api'

function colorFor(disposition: IExoplanet['koi_disposition']) {
  switch (disposition) {
    case 'CONFIRMED': return '#22d3ee' // cyan
    case 'CANDIDATE': return '#60a5fa' // blue
    default: return '#f59e0b' // amber
  }
}

export function ScatterPlot({ data }: { data: IExoplanet[] }) {
  const points = data.map(p => ({
    x: p.koi_period ?? 0,
    y: (p.koi_model_snr ?? 0),
    name: p.name,
    disposition: p.koi_disposition,
  }))
  return (
    <div className="p-4 rounded border border-zinc-800 bg-zinc-900">
      <h2 className="text-lg font-medium mb-3">Período Orbital × SNR</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
            <CartesianGrid stroke="#27272a" />
            <XAxis type="number" dataKey="x" name="Período" unit=" d" stroke="#a1a1aa" tick={{ fill: '#a1a1aa' }} />
            <YAxis type="number" dataKey="y" name="SNR" stroke="#a1a1aa" tick={{ fill: '#a1a1aa' }} />
            <ZAxis range={[60]} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: '#0a0a0a', border: '1px solid #27272a', color: '#e4e4e7' }} />
            <Legend />
            <Scatter name="Exoplanetas" data={points} fill="#60a5fa">
              {points.map((pt, idx) => (
                <circle key={idx} cx={0} cy={0} r={0} fill={colorFor(pt.disposition)} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


