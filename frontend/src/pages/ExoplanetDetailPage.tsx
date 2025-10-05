import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { fetchExoplanets, IExoplanet } from '../services/api'
import { MetricBar } from '../sections/MetricBar'

export function ExoplanetDetailPage() {
  const { planetId } = useParams<{ planetId: string }>()
  const { data, isLoading, error } = useQuery({ queryKey: ['exoplanets'], queryFn: () => fetchExoplanets() })
  const planet: IExoplanet | undefined = (data ?? []).find(p => String(p.id) === String(planetId))

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold title-font">{planet?.name ?? 'Exoplaneta'}</h1>
        <Link className="text-sm text-zinc-400 hover:text-zinc-200" to="/">← Voltar</Link>
      </div>

      {isLoading && <div className="text-zinc-400">Carregando...</div>}
      {error && <div className="text-red-400">Erro ao carregar.</div>}
      {!isLoading && !planet && <div className="text-zinc-400">Exoplaneta não encontrado.</div>}

      {planet && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded glass">
            <div className="text-sm text-zinc-400 mb-3">Identificação</div>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <div className="text-zinc-400">Disposição</div><div>{planet.koi_disposition}</div>
              <div className="text-zinc-400">Zona Habitável</div><div>{planet.isInHabitableZone === null || planet.isInHabitableZone === undefined ? '—' : planet.isInHabitableZone ? 'Sim' : 'Não'}</div>
            </div>
            <div className="text-sm text-zinc-400 mt-4 mb-2">Parâmetros Orbitais</div>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <div className="text-zinc-400">Período</div><div>{planet.koi_period ?? '—'} d</div>
              <div className="text-zinc-400">Duração</div><div>{planet.koi_duration ?? '—'}</div>
              <div className="text-zinc-400">Impacto</div><div>{planet.koi_impact ?? '—'}</div>
            </div>
            <div className="text-sm text-zinc-400 mt-4 mb-2">Dados de Observação</div>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <div className="text-zinc-400">Profundidade</div><div>{planet.koi_depth ?? '—'}</div>
              <div className="text-zinc-400">SNR</div><div>{planet.koi_model_snr ?? '—'}</div>
              <div className="text-zinc-400">time0bk</div><div>{planet.koi_time0bk ?? '—'}</div>
            </div>
          </div>
          <div className="p-4 rounded glass">
            <div className="text-sm text-zinc-400 mb-3">Características Físicas</div>
            <div className="space-y-3">
              <MetricBar label="Diâmetro" value={planet.diameter ?? null} max={150000} refValue={12742} unit="km" />
              <MetricBar label="Temperatura" value={planet.temperature ?? null} max={1500} refValue={288} unit="K" />
            </div>
            <div className="text-sm text-zinc-400 mt-4 mb-2">Visual Conceitual</div>
            <div className="h-48 rounded bg-gradient-to-br from-cyan-900/30 to-zinc-900 border border-zinc-800" />
          </div>
        </div>
      )}
    </div>
  )
}



