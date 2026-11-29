import { useData } from '../lib/data'
import { PieChart, Users, Building } from 'lucide-react'

export function FunilView() {
  const { loading } = useData()

  // Regional vacancies breakdown from PC/CE Lotation PDF
  const regionalVacancies = [
    { name: 'Sobral e Região Norte', count: 38, pct: '6.8%', highlight: true },
    { name: 'DRCO - Repressão ao Crime Organizado', count: 42, pct: '7.5%', highlight: true },
    { name: 'DHPP - Homicídios e Proteção à Pessoa', count: 36, pct: '6.4%', highlight: true },
    { name: 'Maracanaú e Região Metropolitana', count: 23, pct: '4.1%' },
    { name: 'Maranguape e Adjacências', count: 21, pct: '3.7%' },
    { name: 'Caucaia e Litoral Oeste', count: 18, pct: '3.2%' },
    { name: 'Juazeiro do Norte e Cariri', count: 32, pct: '5.7%' },
    { name: 'Iguatu e Sertão Central', count: 26, pct: '4.6%' },
    { name: 'Crateús e Inhamuns', count: 24, pct: '4.3%' },
    { name: 'Quixadá e Sertões', count: 22, pct: '3.9%' },
    { name: 'Delegacias Especializadas Fortaleza (DCA/DEAM)', count: 48, pct: '8.5%' },
    { name: 'Demais Delegacias Municipais do Interior', count: 232, pct: '41.3%' },
  ]

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <div className="w-10 h-10 border-4 border-sea/20 border-t-sea rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-600">
          Carregando dados do funil e lotação...
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sea/10 text-sea">
          <PieChart className="w-3.5 h-3.5" />
          <span>Dados Oficiais</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
          O Funil da Turma 1: Do CFP à Lotação
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          Acompanhe os números reais da T1: convocados para o curso, evasões, aprovação no provão e a distribuição oficial das vagas no Ceará.
        </p>
      </div>

      {/* Visual Funnel Cards */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-ink flex items-center gap-2 uppercase tracking-wider text-slate-400">
          <Users className="w-4 h-4 text-sea" />
          <span>Etapas Oficiais da Turma 1</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Etapa 1 · Matrícula CFP
            </span>
            <p className="text-2xl font-black text-ink font-mono">840</p>
            <p className="text-xs font-bold text-slate-700">Convocados Efetivos</p>
            <div className="pt-2 mt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-0.5">
              <p>• 500 Vagas Imediatas</p>
              <p>• 261 Cadastro de Reserva</p>
              <p>• 54 Chamada Complementar</p>
              <p>• 25 Entrantes (atos suplementares)</p>
              <p className="text-rose-700 font-bold">• 91 Evasões/Desistências (10.8%)</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Etapa 2 · Provão dos Regulares
            </span>
            <p className="text-2xl font-black text-ink font-mono">697</p>
            <p className="text-xs font-bold text-slate-700">Inscritos no Provão (P1)</p>
            <div className="pt-2 mt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-0.5">
              <p>• 689 Presentes (8 faltosos)</p>
              <p className="text-emerald-700 font-bold">• 567 Aprovados (82.3%)</p>
              <p className="text-rose-700">• 122 Reprovados (17.7%)</p>
              <p className="text-slate-400">Comunicado 284/2026</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Etapa 3 · Provão dos Complementares
            </span>
            <p className="text-2xl font-black text-ink font-mono">52</p>
            <p className="text-xs font-bold text-slate-700">Inscritos dos Complementares</p>
            <div className="pt-2 mt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-0.5">
              <p className="text-emerald-700 font-bold">• 44 Aprovados (84.6%)</p>
              <p className="text-rose-700">• 8 Reprovados</p>
              <p className="text-slate-500">• Curso feito em seguida</p>
              <p className="text-amber-700 font-semibold">• Lotação ainda não saiu</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl p-4 border-2 border-sea/30 shadow-2xs space-y-1 bg-sea/5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sea">
              Etapa 4 · Lotação da T1
            </span>
            <p className="text-2xl font-black text-sea font-mono">562</p>
            <p className="text-xs font-bold text-ink">Convocados Escolha de Vagas</p>
            <div className="pt-2 mt-2 border-t border-sea/20 text-[11px] text-slate-600 space-y-0.5">
              <p>• 399 Ampla Concorrência</p>
              <p>• 138 Cota Negro (20%)</p>
              <p>• 25 Cota PcD (5%)</p>
              <p className="text-slate-400">Regulares empossados</p>
            </div>
          </div>
        </div>
      </div>

      {/* Distribution of vacancies */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-sea" />
            <h3 className="text-sm font-bold text-ink">
              Distribuição das 562 Vagas da Lotação Oficial
            </h3>
          </div>
          <span className="text-[11px] font-mono font-bold text-slate-400">
            Fonte: COGEP / PC-CE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {regionalVacancies.map((reg) => (
            <div
              key={reg.name}
              className={`p-3 rounded-xl border transition-all ${
                reg.highlight
                  ? 'bg-sea/5 border-sea/30 shadow-2xs'
                  : 'bg-slate-50/70 border-slate-200/70'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold text-ink leading-tight">
                  {reg.name}
                </span>
                <span className="font-mono font-black text-sm text-sea shrink-0">
                  {reg.count}
                </span>
              </div>
              <div className="flex items-center justify-between mt-1.5 pt-1.5 border-t border-slate-200/50 text-[10px] text-slate-500">
                <span>Representatividade</span>
                <span className="font-semibold text-slate-700">{reg.pct}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
