import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import type { ConvocadoMaster } from '../../types'
import { Badge } from '../ui/Badge'
import { X, Award, FileText, CheckCircle2, ChevronUp, ChevronDown } from 'lucide-react'

interface DesktopSideDrawerProps {
  convocado: ConvocadoMaster | null
  onClose: () => void
  onNext?: () => void
  onPrev?: () => void
}

export function DesktopSideDrawer({
  convocado,
  onClose,
  onNext,
  onPrev,
}: DesktopSideDrawerProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!convocado) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown' && onNext) {
        e.preventDefault()
        onNext()
      }
      if (e.key === 'ArrowUp' && onPrev) {
        e.preventDefault()
        onPrev()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [convocado, onClose, onNext, onPrev])

  if (!convocado) return null
  const c = convocado
  const isPcd = c.segmento === 'PcD' || c.segmento === 'Negro e PcD'
  const isNegro = c.segmento === 'Negro'

  return (
    <AnimatePresence>
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md pointer-events-none flex">
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="pointer-events-auto h-full w-full bg-white/95 backdrop-blur-2xl border-l border-slate-200 shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black text-ink font-mono">
                  {c.posicao_convocacao}º Lugar
                </span>
                {isPcd && <Badge variant="gold">Cota PcD (5%)</Badge>}
                {!isPcd && isNegro && <Badge variant="purple">Cota Negro (20%)</Badge>}
                {!isPcd && !isNegro && <Badge variant="neutral">Ampla</Badge>}
              </div>
              <h2 className="text-lg font-bold text-ink mt-1">{c.nome}</h2>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-mono mt-0.5">
                <span>Inscrição nº {c.pedido}</span>
                {c.data_nascimento && <span>· Nasc: {c.data_nascimento}</span>}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {onPrev && (
                <button
                  onClick={onPrev}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  title="Candidato anterior (Seta Cima)"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
              )}
              {onNext && (
                <button
                  onClick={onNext}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  title="Próximo candidato (Seta Baixo)"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors ml-1"
                title="Fechar (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {/* Diagnóstico Pericial */}
            <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-sea uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" /> Diagnóstico Oficial de Lotação
              </div>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                {c.diagnostico_explicativo}
              </p>
            </div>

            {/* Score Overview */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Concurso</span>
                <p className="text-lg font-bold text-ink font-mono mt-0.5">
                  {c.concurso.nota_total.toFixed(2)}
                </p>
                <span className="text-[10px] text-slate-500 font-mono">
                  {c.concurso.rank_display || `${c.concurso.rank_geral}º geral`}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Provão AESP</span>
                <p className="text-lg font-bold text-sea font-mono mt-0.5">
                  {c.provao.nota_total}
                </p>
                <span className="text-[10px] text-slate-500 font-mono">
                  / 100 pontos
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Movimento</span>
                <p className={`text-lg font-bold font-mono mt-0.5 ${
                  c.comparativo_posicoes.delta_vs_concurso > 0
                    ? 'text-emerald-700'
                    : c.comparativo_posicoes.delta_vs_concurso < 0
                    ? 'text-rose-700'
                    : 'text-slate-500'
                }`}>
                  {c.comparativo_posicoes.delta_vs_concurso > 0 ? `+${c.comparativo_posicoes.delta_vs_concurso}` : c.comparativo_posicoes.delta_vs_concurso}
                </p>
                <span className="text-[10px] text-slate-500 font-mono">
                  no segmento
                </span>
              </div>
            </div>

            {/* Detalhes do Concurso */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                <FileText className="w-4 h-4 text-slate-400" /> Desempenho no Concurso Público
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex justify-between p-2.5 rounded-xl bg-slate-50">
                  <span className="text-slate-500">Objetiva:</span>
                  <strong className="font-mono">{c.concurso.objetiva} pts</strong>
                </div>
                <div className="flex justify-between p-2.5 rounded-xl bg-slate-50">
                  <span className="text-slate-500">Discursiva:</span>
                  <strong className="font-mono">{c.concurso.discursiva.toFixed(2)} pts</strong>
                </div>
                {c.concurso.lingua_portuguesa !== undefined && (
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50">
                    <span className="text-slate-500">Língua Portuguesa:</span>
                    <strong className="font-mono">{c.concurso.lingua_portuguesa}</strong>
                  </div>
                )}
                {c.concurso.raciocinio_logico !== undefined && (
                  <div className="flex justify-between p-2.5 rounded-xl bg-slate-50">
                    <span className="text-slate-500">Raciocínio Lógico:</span>
                    <strong className="font-mono">{c.concurso.raciocinio_logico}</strong>
                  </div>
                )}
              </div>
            </div>

            {/* As 10 Disciplinas da AESP */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-ink">
                  <Award className="w-4 h-4 text-sea" /> As 10 Disciplinas do Provão AESP
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Nota mínima: 7,0
                </span>
              </div>
              <div className="space-y-2 text-xs">
                {Object.entries(c.provao.disciplinas || {}).map(([materia, nota]) => (
                  <div
                    key={materia}
                    className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-slate-700 font-medium truncate pr-2">
                      {materia.replace(/^\d+-/, '').replace(/_/g, ' ')}
                    </span>
                    <span
                      className={`font-mono font-bold px-2 py-0.5 rounded-md ${
                        nota >= 9
                          ? 'bg-emerald-50 text-emerald-800'
                          : nota >= 7
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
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
