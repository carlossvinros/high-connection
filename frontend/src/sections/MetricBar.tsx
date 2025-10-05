interface MetricBarProps {
  label: string
  value: number | null | undefined
  max: number
  refValue?: number
  unit?: string
}

export function MetricBar({ label, value, max, refValue, unit }: MetricBarProps) {
  const v = typeof value === 'number' ? Math.max(0, Math.min(max, value)) : 0
  const pct = Math.round((v / max) * 100)
  const refPct = refValue ? Math.round((Math.min(max, Math.max(0, refValue)) / max) * 100) : null
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <div className="text-zinc-400">{label}</div>
        <div>{value ?? '—'}{unit ? ` ${unit}` : ''}</div>
      </div>
      <div className="mt-1 h-2 w-full rounded bg-zinc-800 relative overflow-hidden">
        <div className="h-full bg-cyan-600" style={{ width: `${pct}%` }} />
        {refPct !== null && (
          <div className="absolute top-0 bottom-0 w-0.5 bg-amber-400" style={{ left: `${refPct}%` }} title="Referência" />
        )}
      </div>
    </div>
  )
}


