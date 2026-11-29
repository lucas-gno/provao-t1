import type { ConvocadoMaster } from '../../types'
import { Badge } from '../ui/Badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface MobileCandidateCardProps {
  convocado: ConvocadoMaster
  onSelect: (c: ConvocadoMaster) => void
}

export function MobileCandidateCard({ convocado, onSelect }: MobileCandidateCardProps) {
  const delta = convocado.comparativo_posicoes.delta_vs_concurso
  const isPcd = convocado.segmento === 'PcD' || convocado.segmento === 'Negro e PcD'
  const isNegro = convocado.segmento === 'Negro'

  return (
    <div
      onClick={() => onSelect(convocado)}
      className="tap-active group relative bg-white/90 rounded-xl p-3 border border-slate-200/80 shadow-2xs hover:border-sea/30 transition-all cursor-pointer w-full min-w-0"
    >
      <div className="flex items-center justify-between gap-2.5 w-full min-w-0">
        {/* Left: Position & Candidate Info */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="flex flex-col items-center justify-center w-10 h-10 rounded-lg bg-slate-100 text-slate-800 shrink-0 font-mono font-bold text-xs">
            {convocado.posicao_convocacao}º
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-ink truncate group-hover:text-sea transition-colors">
              {convocado.nome}
            </h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
              <span className="text-[11px] font-mono text-slate-400">
                #{convocado.pedido}
              </span>
              {convocado.is_cotista_na_ampla ? (
                <Badge variant="teal" size="sm" title="Cotista com nota de ampla concorreu na ampla sem consumir cota (Edital 5.2.6)">
                  Ampla (cotista)
                </Badge>
              ) : isPcd ? (
                <Badge variant="gold" size="sm">Cota PcD</Badge>
              ) : isNegro ? (
                <Badge variant="purple" size="sm">Cota Negro</Badge>
              ) : (
                <Badge variant="neutral" size="sm">Ampla</Badge>
              )}
              <span className="text-[10px] text-slate-400 font-mono">
                {convocado.concurso.rank_display || `${convocado.concurso.nota_total.toFixed(2)} pts`}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Provão Score and Movement Delta */}
        <div className="flex flex-col items-end shrink-0 text-right pl-2">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-bold text-sea font-mono">
              {convocado.provao.nota_total}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">pts</span>
          </div>
          <span className="text-[10px] text-slate-400 -mt-0.5 mb-0.5">Provão</span>

          <div>
            {delta > 0 && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200">
                <TrendingUp className="w-2.5 h-2.5" /> +{delta}
              </span>
            )}
            {delta < 0 && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded-md border border-rose-200">
                <TrendingDown className="w-2.5 h-2.5" /> {delta}
              </span>
            )}
            {delta === 0 && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-md border border-slate-200">
                <Minus className="w-2.5 h-2.5" /> 0
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
