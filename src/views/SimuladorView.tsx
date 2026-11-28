import { useState, useMemo } from 'react'
import { useData } from '../lib/data'
import { simulateT2 } from '../lib/simulator'
import type { T2Candidate } from '../types'
import { Search, Sliders, CheckCircle2, AlertCircle, UserCheck, X } from 'lucide-react'

export function SimuladorView() {
  const { t2Candidates, loading } = useData()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCandidate, setSelectedCandidate] = useState<T2Candidate | null>(null)
  const [t2Size, setT2Size] = useState<number>(840)
  const [provaoScore, setProvaoScore] = useState<number>(92.4)

  // Autocomplete search
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return []
    const q = searchQuery.toLowerCase().trim()
    return t2Candidates
      .filter((c) => {
        if (c.name.toLowerCase().includes(q)) return true
        if (String(c.pedido).startsWith(q)) return true
        return false
      })
      .slice(0, 8)
  }, [t2Candidates, searchQuery])

  // Simulation calculation
  const simulation = useMemo(() => {
    if (!selectedCandidate) return null
    return simulateT2(selectedCandidate, t2Candidates, t2Size, provaoScore)
  }, [selectedCandidate, t2Candidates, t2Size, provaoScore])

  const t2Presets = [500, 700, 840, 1000]
  const provaoPresets = [
    { label: 'Corte (70)', value: 70 },
    { label: 'Mediano (85)', value: 85 },
    { label: 'Média T1 (92.4)', value: 92.4 },
    { label: 'Destaque (98)', value: 98 },
    { label: 'Gabarito (100)', value: 100 },
  ]

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <div className="w-10 h-10 border-4 border-sea/20 border-t-sea rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-600">
          Carregando banco de candidatos da T2...
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sea/10 text-sea">
          <span>Simulador Oficial da 2ª Turma</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
          Projeção de Lotação na 2ª Turma (T2)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          Descubra qual será sua posição na convocação de escolha de vagas se o cálculo de 15:1 da T1 for mantido pela AESP/COGEP na T2.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3">
        <label className="block text-xs font-bold text-ink uppercase tracking-wider">
          Pesquisar Candidato da Turma 2 (1.477 na fila)
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Digite seu nome completo ou número de inscrição (Ex: Lucas Galdino ou 19316)..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-ink placeholder-slate-400 focus:outline-hidden focus:border-sea focus:ring-2 focus:ring-sea/10 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 p-1 rounded-full text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Autocomplete Dropdown */}
        {searchResults.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg divide-y divide-slate-100 max-h-60 overflow-y-auto">
            {searchResults.map((cand) => (
              <div
                key={cand.pedido}
                onClick={() => {
                  setSelectedCandidate(cand)
                  setSearchQuery('')
                }}
                className="p-3 hover:bg-sea/5 cursor-pointer flex items-center justify-between text-xs transition-colors"
              >
                <div>
                  <p className="font-bold text-ink">{cand.name}</p>
                  <p className="text-[11px] text-slate-500">
                    Inscrição #{cand.pedido} · {cand.segment} · Geral #{cand.rank_geral}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-sea">
                    {cand.score_concurso.toFixed(2)} pts
                  </span>
                  <p className="text-[10px] text-slate-400">
                    {cand.ampla_pos ? `Ampla #${cand.ampla_pos}` : cand.negro_pos ? `Cota #${cand.negro_pos}` : `PcD #${cand.pcd_pos}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* When NO candidate is selected: clean invitation state */}
      {!selectedCandidate && (
        <div className="bg-white/80 rounded-2xl border border-dashed border-slate-300 p-8 text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-ink">Nenhum candidato selecionado</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Digite seu nome ou número de inscrição na busca acima para ver sua posição exata na fila da T2 e simular sua colocação na lotação oficial.
          </p>
        </div>
      )}

      {/* When a candidate IS selected: Real Simulator */}
      {selectedCandidate && simulation && (
        <div className="space-y-6">
          {/* Candidate Info Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-sea" />
                  <h2 className="text-lg font-bold text-ink">{selectedCandidate.name}</h2>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Inscrição #{selectedCandidate.pedido} · {selectedCandidate.condition} · Segmento {selectedCandidate.segment}
                </p>
              </div>

              <button
                onClick={() => setSelectedCandidate(null)}
                className="self-start sm:self-center text-xs font-semibold text-slate-400 hover:text-slate-700 hover:underline"
              >
                Trocar candidato
              </button>
            </div>

            {/* Position Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                Geral oficial #{selectedCandidate.rank_geral}
              </span>
              {selectedCandidate.ampla_pos != null && (
                <span className="px-2.5 py-1 rounded-lg bg-sea/10 text-sea font-bold">
                  Ampla efetiva #{selectedCandidate.ampla_pos} na fila da T2
                </span>
              )}
              {selectedCandidate.negro_pos != null && (
                <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800 font-bold">
                  Cota efetiva #{selectedCandidate.negro_pos} na fila da T2
                </span>
              )}
              {selectedCandidate.pcd_pos != null && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 font-bold">
                  PcD efetiva #{selectedCandidate.pcd_pos} na fila da T2
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono font-bold">
                Nota concurso: {selectedCandidate.score_concurso.toFixed(2)} pts
              </span>
            </div>

            {/* Calling Requirement */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sea shrink-0" />
              <span>
                Pra você entrar na T2: <strong>Turma de pelo menos {selectedCandidate.min_vagas_t2} vagas</strong>.
              </span>
            </div>
          </div>

          {/* Interactive Controls */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-5">
            {/* Control 1: T2 Size */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-ink flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-sea" />
                  <span>Tamanho Previsto da Turma 2 (T2)</span>
                </label>
                <span className="text-base font-extrabold text-sea font-mono">{t2Size} vagas</span>
              </div>

              <input
                type="range"
                min="300"
                max="1430"
                step="10"
                value={t2Size}
                onChange={(e) => setT2Size(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sea"
              />

              <div className="flex flex-wrap gap-2">
                {t2Presets.map((size) => (
                  <button
                    key={size}
                    onClick={() => setT2Size(size)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      t2Size === size
                        ? 'bg-sea text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {size} vagas {size === 840 && '(Provável)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Control 2: Provão Score */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-ink">
                  Sua Nota Estimada no Provão da AESP (0 a 100)
                </label>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-sea font-mono">{provaoScore.toFixed(1)}</span>
                  <span className="text-xs text-slate-400">/ 100 pts</span>
                </div>
              </div>

              <input
                type="range"
                min="50"
                max="100"
                step="0.5"
                value={provaoScore}
                onChange={(e) => setProvaoScore(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sea"
              />

              <div className="flex flex-wrap gap-2">
                {provaoPresets.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => setProvaoScore(preset.value)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      provaoScore === preset.value
                        ? 'bg-sea text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Display */}
          {simulation.isCalled ? (
            <div className="bg-white rounded-2xl p-6 border-2 border-sea/30 shadow-md space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-ink">
                  Resultado da Projeção para a Lotação da T2
                </h3>
                <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-sea/10 text-sea">
                  Ponderação 15:1
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Posição na sua Lista da T2
                  </span>
                  <p className="text-3xl font-black text-sea mt-1 font-mono">
                    {simulation.simulatedPosInSegment}º
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {simulation.deltaPosInSegment > 0 && (
                      <span className="text-emerald-700 font-bold">+{simulation.deltaPosInSegment} posições ganhas</span>
                    )}
                    {simulation.deltaPosInSegment < 0 && (
                      <span className="text-rose-700 font-bold">{simulation.deltaPosInSegment} posições perdidas</span>
                    )}
                    {simulation.deltaPosInSegment === 0 && 'Posição estável'}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Slot Estimado de Lotação
                  </span>
                  <p className="text-3xl font-black text-ink mt-1 font-mono">
                    {simulation.simulatedSlotInT2}º Lugar
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {simulation.deltaSlotInT2 > 0 && (
                      <span className="text-emerald-700 font-bold">+{simulation.deltaSlotInT2} vagas à frente</span>
                    )}
                    {simulation.deltaSlotInT2 < 0 && (
                      <span className="text-rose-700 font-bold">{simulation.deltaSlotInT2} vagas recuadas</span>
                    )}
                    {simulation.deltaSlotInT2 === 0 && 'Slot mantido'}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Score Final Ponderado
                  </span>
                  <p className="text-3xl font-black text-ink mt-1 font-mono">
                    {simulation.simulatedScore.toFixed(3)}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 font-mono">
                    {selectedCandidate.score_concurso.toFixed(2)} + ({(provaoScore / 15).toFixed(2)})
                  </p>
                </div>
              </div>

              {/* Diagnosis Box */}
              <div className="p-4 rounded-xl bg-sea/5 border border-sea/20 text-xs text-slate-700 leading-relaxed">
                <p className="font-semibold text-sea mb-1">Parecer da Simulação:</p>
                <p>{simulation.diagnostico}</p>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 text-center space-y-2">
              <AlertCircle className="w-8 h-8 text-amber-600 mx-auto" />
              <h3 className="text-base font-bold text-amber-900">Fora desta Projeção</h3>
              <p className="text-xs text-amber-800 max-w-md mx-auto">
                Para uma turma de {t2Size} vagas, sua posição atual não entraria. Você precisa de uma turma de pelo menos <strong>{simulation.minVagasNeeded} vagas</strong> para ser convocado.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
