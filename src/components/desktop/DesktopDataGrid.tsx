import { useState, useMemo } from 'react'
import type { ConvocadoMaster } from '../../types'
import { Badge } from '../ui/Badge'
import { TrendingUp, TrendingDown, Minus, ArrowUpDown, ChevronRight } from 'lucide-react'

interface DesktopDataGridProps {
  convocados: ConvocadoMaster[]
  selectedConvocado: ConvocadoMaster | null
  onSelect: (c: ConvocadoMaster) => void
}

type SortField = 'posicao' | 'nome' | 'concurso' | 'provao' | 'score' | 'delta'

export function DesktopDataGrid({
  convocados,
  selectedConvocado,
  onSelect,
}: DesktopDataGridProps) {
  const [sortField, setSortField] = useState<SortField>('posicao')
  const [sortAsc, setSortAsc] = useState(true)

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc)
    } else {
      setSortField(field)
      setSortAsc(true)
    }
  }

  const sorted = useMemo(() => {
    return [...convocados].sort((a, b) => {
      let v1: number | string = 0
      let v2: number | string = 0

      switch (sortField) {
        case 'posicao':
          v1 = a.posicao_convocacao
          v2 = b.posicao_convocacao
          break
        case 'nome':
          v1 = a.nome
          v2 = b.nome
          break
        case 'concurso':
          v1 = a.concurso.nota_total
          v2 = b.concurso.nota_total
          break
        case 'provao':
          v1 = a.provao.nota_total
          v2 = b.provao.nota_total
          break
        case 'score':
          v1 = a.calculo_final.nota_ponderada_15_para_1
          v2 = b.calculo_final.nota_ponderada_15_para_1
          break
        case 'delta':
          v1 = a.comparativo_posicoes.delta_vs_concurso
          v2 = b.comparativo_posicoes.delta_vs_concurso
          break
      }

      if (v1 < v2) return sortAsc ? -1 : 1
      if (v1 > v2) return sortAsc ? 1 : -1
      return 0
    })
  }, [convocados, sortField, sortAsc])

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
              <th
                onClick={() => handleSort('posicao')}
                className="py-3.5 px-4 cursor-pointer hover:text-slate-800 transition-colors w-24"
              >
                <div className="flex items-center gap-1.5">
                  <span>Posição</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort('nome')}
                className="py-3.5 px-4 cursor-pointer hover:text-slate-800 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <span>Candidato</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3.5 px-4 w-32">Segmento</th>
              <th
                onClick={() => handleSort('concurso')}
                className="py-3.5 px-4 cursor-pointer hover:text-slate-800 transition-colors text-right w-28"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Concurso</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort('provao')}
                className="py-3.5 px-4 cursor-pointer hover:text-slate-800 transition-colors text-right w-28"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Provão</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort('score')}
                className="py-3.5 px-4 cursor-pointer hover:text-slate-800 transition-colors text-right w-32"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Score 15:1</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort('delta')}
                className="py-3.5 px-4 cursor-pointer hover:text-slate-800 transition-colors text-center w-28"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <span>Movimento</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3.5 px-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((c) => {
              const delta = c.comparativo_posicoes.delta_vs_concurso
              const isSelected = selectedConvocado?.pedido === c.pedido
              const isPcd = c.segmento === 'PcD' || c.segmento === 'Negro e PcD'
              const isNegro = c.segmento === 'Negro'

              return (
                <tr
                  key={c.pedido}
                  onClick={() => onSelect(c)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-sea/10 hover:bg-sea/15 font-semibold'
                      : 'hover:bg-slate-50/70'
                  }`}
                >
                  {/* Pos */}
                  <td className="py-3 px-4 font-mono font-bold text-ink">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-800">
                      {c.posicao_convocacao}º
                    </span>
                  </td>

                  {/* Nome & Pedido */}
                  <td className="py-3 px-4">
                    <div className="font-semibold text-ink group-hover:text-sea">
                      {c.nome}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      Inscrição: #{c.pedido}
                    </span>
                  </td>

                  {/* Segmento */}
                  <td className="py-3 px-4">
                    {isPcd && <Badge variant="gold" size="sm">Cota PcD (5%)</Badge>}
                    {!isPcd && isNegro && <Badge variant="purple" size="sm">Cota Negro (20%)</Badge>}
                    {!isPcd && !isNegro && <Badge variant="neutral" size="sm">Ampla</Badge>}
                  </td>

                  {/* Concurso */}
                  <td className="py-3 px-4 text-right font-mono font-medium text-slate-700">
                    <div>{c.concurso.nota_total.toFixed(2)}</div>
                    <span className="text-[10px] text-slate-400">
                      {c.concurso.rank_display || `${c.concurso.rank_geral}º geral`}
                    </span>
                  </td>

                  {/* Provão */}
                  <td className="py-3 px-4 text-right font-mono font-bold text-sea">
                    <div>{c.provao.nota_total}</div>
                    <span className="text-[10px] text-slate-400">/ 100 pts</span>
                  </td>

                  {/* Score 15:1 */}
                  <td className="py-3 px-4 text-right font-mono font-bold text-ink">
                    <div>{c.calculo_final.nota_ponderada_15_para_1.toFixed(3)}</div>
                  </td>

                  {/* Delta */}
                  <td className="py-3 px-4 text-center">
                    {delta > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <TrendingUp className="w-3 h-3" /> +{delta}
                      </span>
                    )}
                    {delta < 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                        <TrendingDown className="w-3 h-3" /> {delta}
                      </span>
                    )}
                    {delta === 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200">
                        <Minus className="w-3 h-3" /> 0
                      </span>
                    )}
                  </td>

                  {/* Arrow */}
                  <td className="py-3 px-3 text-right">
                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-sea' : 'text-slate-300'}`} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
