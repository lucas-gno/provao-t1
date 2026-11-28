import type { ConvocadoMaster } from '../../types'
import { Badge } from '../ui/Badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface MobileCandidateCardProps {
  convocado: ConvocadoMaster
  onSelect: (c: ConvocadoMaster) => void
}

export function MobileCandidateCard({ convocado, onSelect }: MobileCandidateCardProps) {
  const delta = convocado.comparativo_posicoes.delta_vs_concurso
  const isCotaNegro = convocado.slot_tipo.includes('Negro')
  const isCotaPcd = convocado.slot_tipo.includes('PcD')

  return (
    <div
      onClick={() => onSelect(convocado)}
      className="tap-active group relative bg-white/85 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/80 shadow-xs hover:border-sea/30 transition-all cursor-pointer"
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: Position & Badge */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center justify-center w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/60 shrink-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Pos</span>
            <span className="text-base font-extrabold text-ink leading-none font-mono">
              {convocado.posicao_convocacao}º
            </span>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-bold text-ink truncate group-hover:text-sea transition-colors">
              {convocado.nome}
            </h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <span className="text-[11px] font-mono text-slate-400">
                #{convocado.pedido}
              </span>
              {isCotaNegro && (
                <Badge variant="purple" size="sm">
                  Cota Negro (20%)
                </Badge>
              )}
              {isCotaPcd && (
                <Badge variant="gold" size="sm">
                  Cota PcD (5%)
                </Badge>
              )}
              {!isCotaNegro && !isCotaPcd && (
                <Badge variant="neutral" size="sm">
                  Ampla
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Right: Score and Movement Delta */}
        <div className="flex flex-col items-end shrink-0">
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-400">Nota:</span>
            <span className="text-sm font-bold text-ink font-mono">
              {convocado.calculo_final.nota_ponderada_15_para_1.toFixed(2)}
            </span>
          </div>

          <div className="mt-1">
            {delta > 0 && (
              <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <TrendingUp className="w-3 h-3" /> +{delta}
              </span>
            )}
            {delta < 0 && (
              <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                <TrendingDown className="w-3 h-3" /> {delta}
              </span>
            )}
            {delta === 0 && (
              <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200">
                <Minus className="w-3 h-3" /> 0
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
