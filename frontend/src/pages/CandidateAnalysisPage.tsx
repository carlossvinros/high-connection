import { useState } from 'react'

export function CandidateAnalysisPage() {
  const [fileName, setFileName] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Análise de Candidatos</h1>
      <p className="text-sm text-zinc-400">Envie um CSV/Parquet para análise pelo modelo de ML.</p>
      <label className="inline-flex items-center gap-3 px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 cursor-pointer">
        <input type="file" className="hidden" onChange={(e) => {
          const f = e.target.files?.[0]
          setFileName(f ? f.name : null)
        }} />
        <span>Selecionar arquivo</span>
      </label>
      {fileName && <p className="text-sm text-zinc-300">Arquivo: {fileName}</p>}
      <button className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50" disabled={!fileName}>Enviar</button>
    </div>
  )
}


