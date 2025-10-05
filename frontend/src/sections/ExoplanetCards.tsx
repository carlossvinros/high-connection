import type { IExoplanet } from '../services/api'
import { useNavigate } from 'react-router-dom'

function StatusTag({ status }: { status: IExoplanet['koi_disposition'] }) {
  const map = {
    'CONFIRMED': 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    'CANDIDATE': 'bg-blue-500/20 text-blue-300 border-blue-400/40',
    'FALSE POSITIVE': 'bg-amber-500/20 text-amber-300 border-amber-400/40',
  } as const
  return <span className={`px-2 py-0.5 text-xs rounded border ${map[status]}`}>{status}</span>
}

export function ExoplanetCards({ data }: { data: IExoplanet[] }) {
  const navigate = useNavigate()
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {data.map((p) => (
        <button key={p.id} onClick={()=> navigate(`/planet/${encodeURIComponent(p.id)}`)} className="text-left p-4 rounded glass hover:border-zinc-500 hover:shadow-[0_0_0_1px_rgba(96,165,250,0.25)] transition-colors">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-medium">{p.name}</h3>
            <StatusTag status={p.koi_disposition} />
          </div>
          <div className="mt-3 text-sm text-zinc-300 space-y-1">
            <div className="flex items-center justify-between"><span className="text-zinc-400">Período</span><span>{p.koi_period ?? '—'} d</span></div>
            <div className="flex items-center justify-between"><span className="text-zinc-400">SNR</span><span>{p.koi_model_snr ?? '—'}</span></div>
            <div className="flex items-center justify-between"><span className="text-zinc-400">Habitável</span><span>{p.isInHabitableZone ? 'Sim' : 'Não'}</span></div>
          </div>
          <div className="mt-3 text-xs text-zinc-500">Tipo: Rochoso</div>
        </button>
      ))}
    </div>
  )
}


