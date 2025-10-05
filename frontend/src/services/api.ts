export interface IExoplanet {
  id: string
  name: string
  koi_disposition: 'CONFIRMED' | 'CANDIDATE' | 'FALSE POSITIVE'
  koi_period?: number | null
  koi_duration?: number | null
  koi_depth?: number | null
  koi_model_snr?: number | null
  koi_impact?: number | null
  koi_time0bk?: number | null
  mass?: number | null
  isInHabitableZone?: boolean | null
  temperature?: number | null // effective temperature or equilibrium (K)
  diameter?: number | null // earth radii or km (mock purposes)
}

export async function fetchExoplanets(): Promise<IExoplanet[]> {
  // Mock local data por enquanto
  const res = await fetch('/data/exoplanets.json')
  if (!res.ok) throw new Error('Falha ao carregar exoplanetas')
  return res.json()
}


