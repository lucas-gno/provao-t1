import { motion, AnimatePresence } from 'motion/react'
import type { ConvocadoMaster } from '../../types'
import { Badge } from '../ui/Badge'
import { X, Award, FileText, CheckCircle2 } from 'lucide-react'

interface MobileCandidateSheetProps {
  convocado: ConvocadoMaster | null
  onClose: () => void
}

export function MobileCandidateSheet({ convocado, onClose }: MobileCandidateSheetProps) {
  if (!convocado) return null

  const c = convocado
  const isPcd = c.segmento === 'PcD' || c.segmento === 'Negro e PcD'
  const isNegro = c.segmento === 'Negro'

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-xs"
        />

        {/* Apple Style Spring Sheet */}
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="relative w-full max-w-lg bg-white rounded-t-3xl border-t border-slate-200 shadow-2xl z-10 max-h-[88vh] flex flex-col pb-safe"
        >
          {/* Drag Handle */}
          <div className="flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing">
            <div className="w-10 h-1.5 rounded-full bg-slate-300" />
          </div>

          {/* Header */}
          <div className="px-5 pb-3 border-b border-slate-100 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold text-ink font-mono">
                  {c.posicao_convocacao}º Lugar
                </span>
                {isPcd && <Badge variant="gold">Cota PcD (5%)</Badge>}
                {!isPcd && isNegro && <Badge variant="purple">Cota Negro (20%)</Badge>}
                {!isPcd && !isNegro && <Badge variant="neutral">Ampla</Badge>}
              </div>
              <h2 className="text-base font-bold text-ink mt-0.5">{c.nome}</h2>
              <p className="text-xs text-slate-500 font-mono">Inscrição nº {c.pedido}</p>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors tap-active"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="px-5 py-4 overflow-y-auto space-y-4">
            {/* Diagnóstico Pericial */}
            <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sea uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" /> Diagnóstico Oficial de Lotação
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {c.diagnostico_explicativo}
              </p>
            </div>

            {/* Score Overview */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">Concurso</span>
                <p className="text-base font-bold text-ink font-mono mt-0.5">
                  {c.concurso.nota_total.toFixed(2)}
                </p>
                <span className="text-[10px] text-slate-400 font-mono">
                  {c.concurso.rank_display || `${c.concurso.rank_geral}º geral`}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">Provão AESP</span>
                <p className="text-base font-bold text-sea font-mono mt-0.5">
                  {c.provao.nota_total}
                </p>
                <span className="text-[10px] text-slate-400">/ 100 pts</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">Movimento</span>
                <p className={`text-base font-bold font-mono mt-0.5 ${
                  c.comparativo_posicoes.delta_vs_concurso > 0
                    ? 'text-emerald-700'
                    : c.comparativo_posicoes.delta_vs_concurso < 0
                    ? 'text-rose-700'
                    : 'text-slate-500'
                }`}>
                  {c.comparativo_posicoes.delta_vs_concurso > 0 ? `+${c.comparativo_posicoes.delta_vs_concurso}` : c.comparativo_posicoes.delta_vs_concurso}
                </p>
                <span className="text-[10px] text-slate-400">no segmento</span>
              </div>
            </div>

            {/* Detalhamento do Concurso */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
                <FileText className="w-4 h-4 text-slate-400" /> Notas no Concurso Público
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex justify-between p-2 rounded-lg bg-slate-50">
                  <span className="text-slate-500">Prova Objetiva:</span>
                  <strong className="font-mono">{c.concurso.objetiva} pts</strong>
                </div>
                <div className="flex justify-between p-2 rounded-lg bg-slate-50">
                  <span className="text-slate-500">Prova Discursiva:</span>
                  <strong className="font-mono">{c.concurso.discursiva.toFixed(2)} pts</strong>
                </div>
                {c.concurso.lingua_portuguesa !== undefined && (
                  <div className="flex justify-between p-2 rounded-lg bg-slate-50">
                    <span className="text-slate-500">Língua Portuguesa:</span>
                    <strong className="font-mono">{c.concurso.lingua_portuguesa}</strong>
                  </div>
                )}
                {c.concurso.raciocinio_logico !== undefined && (
                  <div className="flex justify-between p-2 rounded-lg bg-slate-50">
                    <span className="text-slate-500">Raciocínio Lógico:</span>
                    <strong className="font-mono">{c.concurso.raciocinio_logico}</strong>
                  </div>
                )}
              </div>
            </div>

            {/* As 10 Disciplinas do Provão */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
                <Award className="w-4 h-4 text-sea" /> As 10 Disciplinas do Provão AESP
              </div>
              <div className="space-y-1.5 text-xs">
                {Object.entries(c.provao.disciplinas || {}).map(([materia, nota]) => (
                  <div key={materia} className="flex items-center justify-between py-1 border-b border-slate-100 last:border-none">
                    <span className="text-slate-600 truncate pr-2">
                      {materia.replace(/^\d+-/, '').replace(/_/g, ' ')}
                    </span>
                    <span className={`font-mono font-bold px-2 py-0.5 rounded-md ${
                      nota >= 9 ? 'bg-emerald-50 text-emerald-800' : nota >= 7 ? 'bg-slate-100 text-slate-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {nota} / 10
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
