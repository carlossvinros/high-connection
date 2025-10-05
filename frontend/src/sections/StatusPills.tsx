import { useFilterStore } from '../store/useFilterStore'

function Pill({ active, label, onClick, color }: { active: boolean; label: string; onClick: () => void; color: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border transition-colors ${
        active ? `text-white border-${color}-400 shadow-[0_0_12px_rgba(0,0,0,0.2)]` : 'text-zinc-400 border-zinc-700'
      } hover:border-${color}-400`}
      style={active ? { boxShadow: '0 0 12px rgba(96,165,250,0.25), inset 0 0 12px rgba(96,165,250,0.10)' } : undefined}
    >
      {label}
    </button>
  )
}

export function StatusPills() {
  const { dispositions, toggleDisposition } = useFilterStore()
  return (
    <div className="flex flex-wrap gap-3">
      <Pill active={dispositions.confirmed} label="CONFIRMADO" onClick={() => toggleDisposition('confirmed')} color="cyan" />
      <Pill active={dispositions.candidate} label="CANDIDATO" onClick={() => toggleDisposition('candidate')} color="blue" />
      <Pill active={dispositions.falsePositive} label="FALSO POSITIVO" onClick={() => toggleDisposition('falsePositive')} color="amber" />
    </div>
  )
}


