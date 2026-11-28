import { useState, useMemo } from 'react'
import { useData } from '../lib/data'
import { simulateT2Lotação } from '../lib/simulator'
import type { T2Candidate } from '../types'
import { Calculator, Search, Sliders, CheckCircle2, Sparkles, UserCheck } from 'lucide-react'

export function SimuladorView() {
  const { t2Candidates, convocados, loading } = useData()

  // State
  const [selectedCandidate, setSelectedCandidate] = useState<T2Candidate | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [provaoScore, setProvaoScore] = useState<number>(92)
  const [manualConcursoScore, setManualConcursoScore] = useState<number>(100.0)
  const [manualSegment, setManualSegment] = useState<'Ampla' | 'Negro' | 'PcD'>('Ampla')
  const [mode, setMode] = useState<'search' | 'manual'>('search')

  // Search filtered T2 candidates
  const matchingT2Candidates = useMemo(() => {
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

  // Active candidate for simulation
  const candidateForSimulation: T2Candidate = useMemo(() => {
    if (mode === 'search' && selectedCandidate) {
      return selectedCandidate
    }
    return {
      pedido: 999999,
      name: 'Simulação Personalizada',
      segment: manualSegment,
      score_total: manualConcursoScore,
      rank_geral: 1,
    }
  }, [mode, selectedCandidate, manualSegment, manualConcursoScore])

  // Simulation calculation
  const simulation = useMemo(() => {
    if (convocados.length === 0) return null
    return simulateT2Lotação(candidateForSimulation, provaoScore, convocados)
  }, [candidateForSimulation, provaoScore, convocados])

  // Presets
  const presets = [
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
    <div className="max-w-4xl mx-auto space-y-6 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-linear-to-br from-sea/10 via-white to-amber-500/10 rounded-3xl p-6 border border-sea/20 shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sea text-white">
              <Calculator className="w-3.5 h-3.5" />
              <span>Simulador T2 Oficial</span>
            </div>
            <h1 className="text-2xl font-black text-ink tracking-tight">
              Projeção de Lotação para a Turma 2
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              Descubra qual seria sua posição na convocação de escolha de vagas se o cálculo de 15:1 da T1 for mantido para a T2.
            </p>
          </div>

          <img
            src="./badge-t2.png"
            alt="Mesmo Barco T2"
            className="w-20 h-20 object-contain drop-shadow-md shrink-0 self-end sm:self-center"
          />
        </div>
      </div>

      {/* Simulator Control Card */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-6">
        {/* Toggle Mode */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Origem dos Dados do Candidato
          </span>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setMode('search')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'search'
                  ? 'bg-white text-sea shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Buscar na Fila T2 ({t2Candidates.length})
            </button>
            <button
              onClick={() => setMode('manual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                mode === 'manual'
                  ? 'bg-white text-sea shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Digitar Nota Manual
            </button>
          </div>
        </div>

        {/* Mode: Search T2 Candidate */}
        {mode === 'search' && (
          <div className="space-y-3">
            <label className="block text-xs font-bold text-ink">
              Pesquisar Candidato da Turma 2
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Digite seu nome completo ou número de inscrição..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-ink focus:border-sea focus:ring-2 focus:ring-sea/10 transition-all"
              />
            </div>

            {/* Dropdown search suggestions */}
            {matchingT2Candidates.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden divide-y divide-slate-100 max-h-60 overflow-y-auto">
                {matchingT2Candidates.map((cand) => (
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
                        Inscrição #{cand.pedido} · {cand.segment || 'Ampla'}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-sea">
                        {cand.score_total.toFixed(2)} pts
                      </span>
                      <p className="text-[10px] text-slate-400">Nota Concurso</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Selected candidate indicator */}
            {selectedCandidate && (
              <div className="p-3.5 rounded-2xl bg-sea/5 border border-sea/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sea text-white flex items-center justify-center font-bold text-xs">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-ink">{selectedCandidate.name}</h4>
                    <p className="text-[11px] text-slate-500">
                      Inscrição: #{selectedCandidate.pedido} · Segmento: {selectedCandidate.segment || 'Ampla'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-extrabold text-sea">
                    {selectedCandidate.score_total.toFixed(2)} pts
                  </span>
                  <p className="text-[10px] text-slate-400">Concurso</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mode: Manual Input */}
        {mode === 'manual' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">
                Sua Nota Final no Concurso (Objetiva + Discursiva)
              </label>
              <input
                type="number"
                step="0.25"
                min="60"
                max="140"
                value={manualConcursoScore}
                onChange={(e) => setManualConcursoScore(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-mono font-bold text-ink focus:border-sea focus:ring-2 focus:ring-sea/10"
              />
              <p className="text-[11px] text-slate-400 mt-1">Ex: 102.50 ou 98.75</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">
                Segmento de Vaga
              </label>
              <select
                value={manualSegment}
                onChange={(e) => setManualSegment(e.target.value as 'Ampla' | 'Negro' | 'PcD')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-ink focus:border-sea"
              >
                <option value="Ampla">Ampla Concorrência</option>
                <option value="Negro">Cota Negro (20%)</option>
                <option value="PcD">Cota PcD (5%)</option>
              </select>
              <p className="text-[11px] text-slate-400 mt-1">Determina o padrão de alternância na lotação</p>
            </div>
          </div>
        )}

        {/* Provão Score Slider & Presets */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sea" />
              <label className="text-xs font-bold text-ink">
                Nota Estimada no Provão da AESP (0 a 100)
              </label>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-sea font-mono">{Number(provaoScore).toFixed(1)}</span>
              <span className="text-xs font-bold text-slate-400">/ 100</span>
            </div>
          </div>

          {/* Range input */}
          <input
            type="range"
            min="50"
            max="100"
            step="0.5"
            value={provaoScore}
            onChange={(e) => setProvaoScore(parseFloat(e.target.value))}
            className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sea"
          />

          {/* Quick preset buttons */}
          <div className="flex flex-wrap gap-2 pt-1">
            {presets.map((preset) => (
              <button
                key={preset.label}
                onClick={() => setProvaoScore(preset.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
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

      {/* Simulation Result Card */}
      {simulation && (
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 border-2 border-sea/30 shadow-lg space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sea" />
              <h2 className="text-base font-extrabold text-ink">
                Resultado da Projeção de Lotação
              </h2>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-sea/10 text-sea">
              Ponderação 15:1 (Concurso + Provão / 15)
            </span>
          </div>

          {/* Big Slot Display */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Slot Estimado de Chamada
              </span>
              <p className="text-3xl font-black text-ink mt-1 font-mono">
                {simulation.simulatedGlobalSlot}º Lugar
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Na lista geral alternada da COGEP
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Posição no Segmento
              </span>
              <p className="text-3xl font-black text-sea mt-1 font-mono">
                {simulation.simulatedRankInSegment}º
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Em relação à coorte da T1 ({candidateForSimulation.segment || 'Ampla'})
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Score Ponderado Calculado
              </span>
              <p className="text-3xl font-black text-ink mt-1 font-mono">
                {simulation.simulatedScore.toFixed(3)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {candidateForSimulation.score_total.toFixed(2)} + ({(provaoScore / 15).toFixed(2)})
              </p>
            </div>
          </div>

          {/* Diagnostic Box */}
          <div className="p-4 rounded-2xl bg-sea/5 border border-sea/20 space-y-2">
            <div className="flex items-center gap-2 text-sea font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Análise Pericial e Impacto na Escolha de Vagas</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              {simulation.diagnostico}
            </p>
          </div>

          {/* Benchmark with T1 Cohort */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Comparativo com os Convocados da T1
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Nota de Corte Mínima (T1)</span>
                <p className="font-bold text-ink text-sm font-mono mt-0.5">70.00 pts</p>
                <p className="text-[10px] text-emerald-600 mt-0.5">
                  {provaoScore >= 70 ? '✓ Acima do corte mínimo' : '✗ Reprovado (abaixo de 70)'}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Média dos Aprovados (T1)</span>
                <p className="font-bold text-ink text-sm font-mono mt-0.5">92.40 pts</p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Diferença: {(provaoScore - 92.4).toFixed(1)} pts
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-500">Maior Nota Registrada</span>
                <p className="font-bold text-ink text-sm font-mono mt-0.5">100.00 pts</p>
                <p className="text-[10px] text-slate-500 mt-0.5">4 candidatos na T1</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
