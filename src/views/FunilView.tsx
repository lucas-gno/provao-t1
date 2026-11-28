import { useData } from '../lib/data'
import { PieChart, Users, Building, ShieldCheck } from 'lucide-react'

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
    <div className="max-w-4xl mx-auto space-y-8 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-linear-to-br from-slate-900 to-ink text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-emerald-300 backdrop-blur-md">
            <PieChart className="w-3.5 h-3.5" />
            <span>Raio-X da Turma 1</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            O Funil Completo: Do CFP à Lotação
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Acompanhe cada etapa da T1: quantos foram convocados inicialmente, as desistências, a aprovação no provão e como as 562 vagas foram distribuídas no Ceará.
          </p>
        </div>
      </div>

      {/* Visual Funnel Journey */}
      <div className="space-y-4">
        <h2 className="text-base font-extrabold text-ink flex items-center gap-2">
          <Users className="w-4 h-4 text-sea" />
          <span>As 4 Etapas da Coorte T1</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Step 1 */}
          <div className="bg-white/95 rounded-2xl p-5 border border-slate-200/80 shadow-xs relative">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Etapa 1 · Matrícula CFP
            </span>
            <p className="text-2xl font-black text-ink mt-1 font-mono">815</p>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">Convocados Inicialmente</p>
            <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
              <p>• 700 Vagas Imediatas</p>
              <p>• 115 Cadastro de Reserva</p>
              <p className="text-rose-600 font-bold">• 92 Evasões (11.29%)</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white/95 rounded-2xl p-5 border border-slate-200/80 shadow-xs relative">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Etapa 2 · Provão Regular (P1)
            </span>
            <p className="text-2xl font-black text-ink mt-1 font-mono">697</p>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">Inscritos no Provão 1</p>
            <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
              <p>• 689 Presentes (8 faltosos)</p>
              <p className="text-emerald-700 font-bold">• 567 Aprovados (82.3%)</p>
              <p className="text-rose-600">• 122 Reprovados (17.7%)</p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white/95 rounded-2xl p-5 border border-slate-200/80 shadow-xs relative">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Etapa 3 · 2ª Chamada (P2)
            </span>
            <p className="text-2xl font-black text-ink mt-1 font-mono">52</p>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">Inscritos no Provão 2</p>
            <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
              <p className="text-emerald-700 font-bold">• 44 Aprovados (84.6%)</p>
              <p className="text-rose-600">• 8 Reprovados</p>
              <p className="text-slate-400">• Realizado após P1</p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white/95 rounded-2xl p-5 border-2 border-sea/30 shadow-xs relative bg-sea/5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-sea">
              Etapa 4 · Lotação Oficial
            </span>
            <p className="text-2xl font-black text-sea mt-1 font-mono">562</p>
            <p className="text-xs font-semibold text-ink mt-0.5">Convocados Escolha Vagas</p>
            <div className="mt-3 pt-3 border-t border-sea/20 text-[11px] text-slate-600 space-y-1">
              <p>• 399 Ampla Concorrência</p>
              <p>• 138 Cota Negro (20%)</p>
              <p>• 25 Cota PcD (5%)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Distribution of vacancies */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5 text-sea" />
            <h3 className="text-base font-extrabold text-ink">
              Mapeamento das 562 Vagas da Convocação Oficial
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500">
            Fonte: COGEP / PC-CE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {regionalVacancies.map((reg) => (
            <div
              key={reg.name}
              className={`p-3.5 rounded-2xl border transition-all ${
                reg.highlight
                  ? 'bg-sea/5 border-sea/30 shadow-2xs'
                  : 'bg-slate-50/70 border-slate-200/70'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold text-ink leading-tight">
                  {reg.name}
                </span>
                <span className="font-mono font-black text-sm text-sea shrink-0">
                  {reg.count}
                </span>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/50 text-[11px] text-slate-500">
                <span>Representatividade</span>
                <span className="font-semibold text-slate-700">{reg.pct}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Takeaways for T2 */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-amber-400">
          <ShieldCheck className="w-5 h-5" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider">
            O que esses números significam para a Turma 2 (T2)?
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs leading-relaxed text-slate-300">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-1">
            <p className="font-bold text-white text-sm">Taxa de Evasão Real</p>
            <p>
              11.29% dos convocados não iniciaram ou desistiram antes da prova final. Na T2, essa mesma proporção pode liberar de 100 a 160 vagas para quem estiver no cadastro de reserva subsequente.
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-1">
            <p className="font-bold text-white text-sm">Risco de Reprovação</p>
            <p>
              122 alunos (17.7%) reprovaram na 1ª chamada por não atingirem o perfil mínimo (70 pts em disciplinas-chave ou no total). O provão não é apenas formalidade; ele exige estudo focado.
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-1">
            <p className="font-bold text-white text-sm">Lotação no Interior</p>
            <p>
              Mais de 60% das vagas foram para o interior do estado (Sobral, Cariri, Sertão Central e Inhamuns). Conseguir Fortaleza ou Região Metropolitana exigiu estar no top 15% do score final.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
