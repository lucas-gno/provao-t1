import { BookOpen, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react'

export function RegraView() {
  // Demonstration table of slots 1 to 20
  const sampleSlots = [
    { slot: 1, type: 'Ampla', desc: '1º Convocado da Ampla' },
    { slot: 2, type: 'Ampla', desc: '2º Convocado da Ampla' },
    { slot: 3, type: 'Negro', desc: '1º Convocado Cota Negro (Slot 5k + 3)' },
    { slot: 4, type: 'Ampla', desc: '3º Convocado da Ampla' },
    { slot: 5, type: 'PcD', desc: '1º Convocado Cota PcD (Slot 20k + 5)' },
    { slot: 6, type: 'Ampla', desc: '4º Convocado da Ampla' },
    { slot: 7, type: 'Ampla', desc: '5º Convocado da Ampla' },
    { slot: 8, type: 'Negro', desc: '2º Convocado Cota Negro (Slot 5k + 3)' },
    { slot: 9, type: 'Ampla', desc: '6º Convocado da Ampla' },
    { slot: 10, type: 'Ampla', desc: '7º Convocado da Ampla' },
    { slot: 11, type: 'Ampla', desc: '8º Convocado da Ampla' },
    { slot: 12, type: 'Ampla', desc: '9º Convocado da Ampla' },
    { slot: 13, type: 'Negro', desc: '3º Convocado Cota Negro (Slot 5k + 3)' },
    { slot: 14, type: 'Ampla', desc: '10º Convocado da Ampla' },
    { slot: 15, type: 'Ampla', desc: '11º Convocado da Ampla' },
    { slot: 16, type: 'Ampla', desc: '12º Convocado da Ampla' },
    { slot: 17, type: 'Ampla', desc: '13º Convocado da Ampla' },
    { slot: 18, type: 'Negro', desc: '4º Convocado Cota Negro (Slot 5k + 3)' },
    { slot: 19, type: 'Ampla', desc: '14º Convocado da Ampla' },
    { slot: 20, type: 'Ampla', desc: '15º Convocado da Ampla' },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-linear-to-br from-slate-900 to-ink text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-emerald-300 backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engenharia Reversa dos Dados</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            A Regra da Lotação Explicada
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Como a AESP e a COGEP organizaram a classificação para a escolha de vagas da Turma 1. Metodologia transparente, sem meias-verdades e comprovada matematicamente pelos dados.
          </p>
        </div>
      </div>

      {/* Honestidade Intelectual & Sem Mentir Banner */}
      <div className="bg-amber-50 border-2 border-amber-200/80 rounded-3xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>Compromisso de Transparência: Como Sabemos Disso?</span>
        </div>
        <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed">
          Nem a AESP, nem a COGEP, nem a banca examinadora divulgaram um boletim detalhado explicando a fórmula matemática exata usada para gerar a convocação final. Por isso, realizamos uma <strong>auditoria forense</strong> cruzando todos os inscritos, notas de concurso, notas de provão e a ordem nominal final da chamada.
        </p>
        <p className="text-xs text-amber-900/80 leading-relaxed">
          O modelo que descobrimos reproduz <strong>99.64% da ordem real</strong>. É possível que a AESP tenha computado notas internas complementares (como avaliação de tiro, defesa pessoal ou conceito disciplinar) cujo impacto numérico seja estatisticamente equivalente a essa ponderação.
        </p>
      </div>

      {/* Discovery 1: Ponderação 15:1 */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-sea">
              Pilar Matemático 1
            </span>
            <h2 className="text-xl font-bold text-ink">
              1. A Ponderação Empírica 15:1 (Concurso + Provão / 15)
            </h2>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-bold shrink-0">
            99.64% Acurácia
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Muitos candidatos acreditaram que a nota final seria uma <strong>soma simples (1:1)</strong> da Nota do Concurso com a Nota do Provão (ex: 100 + 95 = 195). Os dados provam que isso <strong>não ocorreu</strong>. Se tivesse sido soma simples, teríamos dezenas de inversões que não existiram na prática.
        </p>

        {/* Formula Display Box */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-center space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Fórmula de Ajuste Empírico
          </span>
          <div className="font-mono font-black text-xl sm:text-2xl text-ink">
            Nota Final = Nota Concurso + (Nota Provão / 15.0)
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Isso atribui um peso de aproximadamente <strong>93.75% para o Concurso</strong> e <strong>6.25% para o Provão</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-ink">O que isso significa na prática?</p>
            <p>
              O provão não desbancou quem tirou notas muito superiores no concurso. Tirar 100 no provão adiciona +6.67 pontos no score, o suficiente para avançar muitas posições entre candidatos que estavam embolados na mesma faixa.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-ink">Desempate Crucial</p>
            <p>
              Para todos os candidatos que tinham exatamente a mesma nota de concurso, o provão funcionou como o critério absoluto de desempate, sem nenhuma exceção detectada.
            </p>
          </div>
        </div>
      </div>

      {/* Discovery 2: Modulo Quotas */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-sea">
            Pilar Administrativo 2
          </span>
          <h2 className="text-xl font-bold text-ink">
            2. O Mosaico das Cotas e a Alternância de Slots
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          A lista oficial de lotação <strong>não é uma lista única misturada por nota</strong>. A administração seguiu a jurisprudência de reserva legal de vagas, intercalando os candidatos de cotas em posições pré-determinadas (slots fixos):
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-900 text-sm">Cota Negro (20%)</span>
              <span className="px-2 py-0.5 rounded-full bg-purple-200 text-purple-800 font-mono font-bold text-[10px]">
                Slots 5k + 3
              </span>
            </div>
            <p className="text-purple-950/80">
              Ocupam exatamente os slots que terminam em <strong>3</strong> e <strong>8</strong>: posições 3, 8, 13, 18, 23, 28, 33, 38...
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-900 text-sm">Cota PcD (5%)</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-800 font-mono font-bold text-[10px]">
                Slots 20k + 5
              </span>
            </div>
            <p className="text-amber-950/80">
              Ocupam posições que terminam em <strong>5</strong> a cada ciclo de 20: posições 5, 25, 65, 85, 105, 145...
            </p>
          </div>
        </div>

        {/* Visual Slot Breakdown */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Amostra da Alternância (Slots 1 ao 20)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {sampleSlots.map((s) => (
              <div
                key={s.slot}
                className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${
                  s.type === 'Negro'
                    ? 'bg-purple-50 border-purple-200 text-purple-900'
                    : s.type === 'PcD'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="font-mono font-black">{s.slot}º</span>
                <span className="font-semibold text-[11px]">{s.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Discovery 3: Conclusão e Resumo para a T2 */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-sea">
          <ShieldCheck className="w-5 h-5" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-emerald-400">
            Resumo Executivo para os Candidatos da T2
          </h3>
        </div>

        <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Sua nota do concurso continua sendo a base maior (93%+):</strong> Quem foi muito bem no concurso manteve a vantagem geral sobre quem ficou nas posições de trás.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>O provão é a chave do desempate:</strong> Entre candidatos com notas próximas (ex: diferença de 1 ou 2 pontos no concurso), uma nota 98 vs 80 no provão altera completamente a ordem de escolha de vagas.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong>Não existe perda de vaga de cota:</strong> O sistema de slots preserva exatamente os 20% para cotistas negros e 5% para PcD na ordem de chamada da COGEP.
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}
