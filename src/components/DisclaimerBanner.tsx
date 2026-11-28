import { useState } from 'react'
import { Info, ShieldAlert, ChevronDown, ChevronUp } from 'lucide-react'

export function DisclaimerBanner() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="rounded-2xl border border-sea/20 bg-emerald-50/60 p-3.5 sm:p-4 text-ink shadow-sm transition-all duration-200">
      <div className="flex items-start gap-3">
        <div className="p-1.5 rounded-xl bg-sea/10 text-sea shrink-0 mt-0.5">
          <Info className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs sm:text-sm font-bold text-sea uppercase tracking-wider">
              Aviso sobre os Dados & Metodologia
            </h2>
            <button
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-sea hover:underline focus:outline-none"
            >
              {expanded ? (
                <>
                  Menos detalhes <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Entenda a estimativa <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-ink-muted mt-1 leading-relaxed">
            A AESP e a COGEP <strong>não divulgaram a memória de cálculo oficial</strong> da lotação da T1.
            Para entender as classificações, criamos um cálculo aproximado (proporção estimada 15:1 + alternância de cotas) com <strong>99,64% de aderência matemática</strong> aos dados públicos conhecidos.
          </p>

          {expanded && (
            <div className="mt-3 pt-3 border-t border-sea/15 space-y-2 text-xs text-ink-muted">
              <div className="flex items-start gap-2 bg-white/70 rounded-xl p-2.5 border border-sea/10">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Ressalva importante:</strong> A fórmula matemática foi elaborada por nós apenas para tentar aproximar a ordem real. Não significa que a AESP usou essa regra específica — é bastante provável que a academia tenha considerado outras notas e métricas internas não divulgadas (como notas de tiro, defesa pessoal, conceito de turma ou critérios do edital).
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
