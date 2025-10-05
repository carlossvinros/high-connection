import { useQuery } from '@tanstack/react-query'
import { fetchExoplanets, IExoplanet } from '../services/api'
import { FilterPanel } from '../sections/FilterPanel'
import { useFilterStore } from '../store/useFilterStore'
import { ScatterPlot } from '../sections/ScatterPlot'
import { ExoplanetCards } from '../sections/ExoplanetCards'

export function ExoplanetDashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['exoplanets'],
    queryFn: () => fetchExoplanets(),
  })
  const filters = useFilterStore()

  const filtered: IExoplanet[] = (data ?? []).filter((p) => {
    if (filters.textSearch && !p.name.toLowerCase().includes(filters.textSearch.toLowerCase())) return false
    if (!filters.dispositions.confirmed && p.koi_disposition === 'CONFIRMED') return false
    if (!filters.dispositions.candidate && p.koi_disposition === 'CANDIDATE') return false
    if (!filters.dispositions.falsePositive && p.koi_disposition === 'FALSE POSITIVE') return false
    const within = (val: number | null | undefined, r: {min: number|null, max: number|null}) => {
      if (val == null) return false
      if (r.min != null && val < r.min) return false
      if (r.max != null && val > r.max) return false
      return true
    }
    if (filters.koi_period.min != null || filters.koi_period.max != null) {
      if (!within(p.koi_period ?? null, filters.koi_period)) return false
    }
    if (filters.koi_model_snr.min != null || filters.koi_model_snr.max != null) {
      if (!within(p.koi_model_snr ?? null, filters.koi_model_snr)) return false
    }
    if (filters.temperature.min != null || filters.temperature.max != null) {
      if (!within(p.temperature ?? null, filters.temperature)) return false
    }
    if (filters.diameter.min != null || filters.diameter.max != null) {
      if (!within(p.diameter ?? null, filters.diameter)) return false
    }
    if (filters.isInHabitableZone !== null) {
      if ((p.isInHabitableZone ?? null) !== filters.isInHabitableZone) return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Exoplanets Dashboard</h1>
      <FilterPanel />
      <ScatterPlot data={filtered} />
      <ExoplanetCards data={filtered} />
    </div>
  )
}


