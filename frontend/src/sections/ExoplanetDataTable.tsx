import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'

interface IExoplanet {
  id: string
  name: string
  koi_disposition: 'CONFIRMED' | 'CANDIDATE' | 'FALSE POSITIVE'
  koi_period?: number | null
  koi_duration?: number | null
  koi_depth?: number | null
  koi_model_snr?: number | null
  koi_impact?: number | null
  koi_time0bk?: number | null
}

const columnHelper = createColumnHelper<IExoplanet>()

const columns = [
  columnHelper.accessor('name', { header: 'Nome' }),
  columnHelper.accessor('koi_disposition', { header: 'Disposição' }),
  columnHelper.accessor('koi_period', { header: 'Período' }),
  columnHelper.accessor('koi_duration', { header: 'Duração' }),
  columnHelper.accessor('koi_depth', { header: 'Profundidade' }),
  columnHelper.accessor('koi_model_snr', { header: 'SNR' }),
  columnHelper.accessor('koi_impact', { header: 'Impacto' }),
  columnHelper.accessor('koi_time0bk', { header: 'time0bk' }),
]

export function ExoplanetDataTable({ data, isLoading }: { data: IExoplanet[]; isLoading: boolean }) {
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() })
  return (
    <div className="overflow-auto rounded border border-zinc-800">
      <table className="min-w-full text-sm">
        <thead className="bg-zinc-900">
          {table.getHeaderGroups().map(hg => (
            <tr key={hg.id}>
              {hg.headers.map(h => (
                <th key={h.id} className="px-3 py-2 text-left font-medium text-zinc-300">
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {isLoading ? (
            <tr><td className="px-3 py-3" colSpan={columns.length}>Carregando...</td></tr>
          ) : (
            table.getRowModel().rows.map(r => (
              <tr key={r.id} className="odd:bg-zinc-950 even:bg-zinc-900">
                {r.getVisibleCells().map(c => (
                  <td key={c.id} className="px-3 py-2 text-zinc-200">
                    {flexRender(c.column.columnDef.cell, c.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}


