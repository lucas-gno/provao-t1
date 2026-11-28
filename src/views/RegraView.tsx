import { BookOpen } from 'lucide-react'
import { DisclaimerBanner } from '../components/DisclaimerBanner'

export function RegraView() {
  const sampleSlots = [
    { slot: 1, type: 'Ampla', desc: '1º Convocado da Ampla' },
    { slot: 2, type: 'Ampla', desc: '2º Convocado da Ampla' },
    { slot: 3, type: 'Negro', desc: '1º Convocado Cota Negro (Slot 5k + 3)' },
    { slot: 4, type: 'Ampla', desc: '3º Convocado da Ampla' },
    { slot: 5, type: 'PcD', desc: '1º Convocado Cota PcD' },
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
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sea/10 text-sea">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Metodologia e Regras</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
          A Regra da Lotação Explicada
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          Como a AESP e a COGEP organizaram a classificação para a escolha de vagas da Turma 1. Metodologia transparente, sem meias-verdades e comprovada matematicamente pelos dados.
        </p>
      </div>

      {/* Transparency Disclaimer Banner (Moved here) */}
      <DisclaimerBanner />

      {/* Discovery 1: Ponderação 15:1 */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-sea">
              Pilar Matemático 1
            </span>
            <h2 className="text-lg font-bold text-ink">
              1. A Ponderação Empírica 15:1 (Concurso + Provão / 15)
            </h2>
          </div>
          <div className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-bold shrink-0">
            99.64% Acurácia
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Muitos candidatos acreditaram que a nota final seria uma <strong>soma simples (1:1)</strong> da Nota do Concurso com a Nota do Provão (ex: 100 + 95 = 195). Os dados provam que isso <strong>não ocorreu</strong>. Se tivesse sido soma simples, teríamos centenas de inversões que não existiram na prática.
        </p>

        {/* Formula Box */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Fórmula de Ajuste Empírico
          </span>
          <div className="font-mono font-black text-xl text-ink">
            Nota Final = Nota Concurso + (Nota Provão / 15.0)
          </div>
          <p className="text-xs text-slate-500">
            Isso atribui um peso de aproximadamente <strong>93.75% para o Concurso</strong> e <strong>6.25% para o Provão</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-ink">O que isso significa na prática?</p>
            <p>
              O provão não desbancou quem tirou notas muito superiores no concurso. Tirar 100 no provão adiciona +6.67 pontos no score, o suficiente para avançar muitas posições entre candidatos que estavam embolados na mesma faixa.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-ink">Desempate Crucial</p>
            <p>
              Para todos os candidatos que tinham exatamente a mesma nota de concurso, o provão funcionou como o critério absoluto de desempate, sem nenhuma exceção detectada.
            </p>
          </div>
        </div>
      </div>

      {/* Discovery 2: Modulo Quotas */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-sea">
            Pilar Administrativo 2
          </span>
          <h2 className="text-lg font-bold text-ink">
            2. O Mosaico das Cotas e a Alternância de Vagas
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          A lista oficial de lotação <strong>não é uma lista única misturada por nota</strong>. A administração seguiu a reserva legal de vagas, intercalando os candidatos de cotas em posições pré-determinadas:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-xs space-y-1.5">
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

          <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-900 text-sm">Cota PcD (5%)</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-800 font-mono font-bold text-[10px]">
                Slots 20k + 5
              </span>
            </div>
            <p className="text-amber-950/80">
              Ocupam as posições 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205, 224, 244, 264, 284, 304, 324, 343, 363...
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
                className={`p-2 rounded-lg border text-xs flex items-center justify-between ${
                  s.type === 'Negro'
                    ? 'bg-purple-50 border-purple-200 text-purple-900'
                    : s.type === 'PcD'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <span className="font-mono font-bold">{s.slot}º</span>
                <span className="font-semibold text-[11px]">{s.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
