import { useFilterStore } from '../store/useFilterStore'

function Slider({ label, value, onChange }: { label: string; value: {min: number|null, max: number|null}; onChange: (v:{min:number|null,max:number|null})=>void }) {
  return (
    <div>
      <div className="text-sm text-zinc-400 mb-2">{label}</div>
      <div className="flex items-center gap-2">
        <input type="number" value={value.min ?? ''} onChange={(e)=> onChange({ ...value, min: e.target.value === '' ? null : Number(e.target.value) })} className="w-28 px-2 py-1 rounded bg-zinc-800 border border-zinc-700" placeholder="min" />
        <span className="text-zinc-500">—</span>
        <input type="number" value={value.max ?? ''} onChange={(e)=> onChange({ ...value, max: e.target.value === '' ? null : Number(e.target.value) })} className="w-28 px-2 py-1 rounded bg-zinc-800 border border-zinc-700" placeholder="max" />
      </div>
    </div>
  )
}

export function RangeSliders() {
  const { koi_period, setRange, koi_model_snr, temperature, diameter, setExtraRange, isInHabitableZone, setHabitableZoneFilter } = useFilterStore()
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Slider label="Período Orbital (dias)" value={koi_period} onChange={(v)=>setRange('koi_period', v)} />
      <Slider label="SNR" value={koi_model_snr} onChange={(v)=>setRange('koi_model_snr', v)} />
      <div>
        <div className="text-sm text-zinc-400 mb-2">Zona Habitável</div>
        <div className="flex items-center gap-3 text-sm">
          <button className={`px-3 py-1 rounded border ${isInHabitableZone===null? 'border-zinc-600 text-zinc-300':'border-zinc-700 text-zinc-400'}`} onClick={()=>setHabitableZoneFilter(null)}>Qualquer</button>
          <button className={`px-3 py-1 rounded border ${isInHabitableZone===true? 'border-cyan-400 text-white':'border-zinc-700 text-zinc-400'}`} onClick={()=>setHabitableZoneFilter(true)}>Sim</button>
          <button className={`px-3 py-1 rounded border ${isInHabitableZone===false? 'border-amber-400 text-white':'border-zinc-700 text-zinc-400'}`} onClick={()=>setHabitableZoneFilter(false)}>Não</button>
        </div>
      </div>
      <Slider label="Temperatura (K)" value={temperature} onChange={(v)=>setExtraRange('temperature', v)} />
      <Slider label="Diâmetro (km)" value={diameter} onChange={(v)=>setExtraRange('diameter', v)} />
    </div>
  )
}


