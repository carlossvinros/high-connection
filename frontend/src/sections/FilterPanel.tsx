import { useFilterStore } from '../store/useFilterStore'
import { StatusPills } from './StatusPills'
import { RangeSliders } from './RangeSliders'

export function FilterPanel() {
  const { textSearch, setTextSearch, resetFilters, dispositions, toggleDisposition, koi_period, koi_model_snr, setRange } = useFilterStore()
  return (
    <div className="p-4 rounded border border-zinc-800 bg-zinc-900">
      <div className="flex items-center gap-3">
        <input
          value={textSearch}
          onChange={(e) => setTextSearch(e.target.value)}
          className="w-full px-3 py-2 rounded bg-zinc-800 border border-zinc-700 outline-none"
          placeholder="Buscar por nome..."
        />
        <button onClick={resetFilters} className="px-3 py-2 rounded bg-zinc-800 border border-zinc-700 hover:bg-zinc-700">Limpar</button>
      </div>
      <div className="mt-4 space-y-4">
        <StatusPills />
        <RangeSliders />
      </div>
    </div>
  )
}


