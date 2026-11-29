import { useState, useMemo, useEffect } from 'react'
import { useData } from '../lib/data'
import { usePlatform } from '../lib/platform'
import { simulateT2, buildT2SimulatedQueue } from '../lib/simulator'
import type { T2Candidate } from '../types'
import { Badge } from '../components/ui/Badge'
import {
  Search,
  Sliders,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  X,
  HelpCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  ListOrdered,
  ChevronDown,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react'

export function SimuladorView() {
  const { t2Candidates, loading } = useData()
  const { isMobile } = usePlatform()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCandidate, setSelectedCandidate] = useState<T2Candidate | null>(null)
  const [t2Size, setT2Size] = useState<number>(500)
  const [provaoScore, setProvaoScore] = useState<number>(91.6)
  const [activeTooltip, setActiveTooltip] = useState<'pos' | 'slot' | null>(null)
  const [queueDisplayLimit, setQueueDisplayLimit] = useState<number>(50)
  const [queueFilter, setQueueFilter] = useState<'all' | 'ampla' | 'negro' | 'pcd'>('all')

  // Dismiss tooltip when clicking anywhere
  useEffect(() => {
    function handleDocClick() {
      setActiveTooltip(null)
    }
    if (activeTooltip) {
      window.addEventListener('click', handleDocClick)
      return () => window.removeEventListener('click', handleDocClick)
    }
  }, [activeTooltip])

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

  // Simulation calculation for single candidate
  const simulation = useMemo(() => {
    if (!selectedCandidate) return null
    return simulateT2(selectedCandidate, t2Candidates, t2Size, provaoScore)
  }, [selectedCandidate, t2Candidates, t2Size, provaoScore])

  // Dynamic T2 Simulated Lotation Queue
  const simulatedQueue = useMemo(() => {
    return buildT2SimulatedQueue(t2Candidates, t2Size, selectedCandidate, provaoScore)
  }, [t2Candidates, t2Size, selectedCandidate, provaoScore])

  // Filtered queue
  const filteredQueue = useMemo(() => {
    if (queueFilter === 'all') return simulatedQueue
    if (queueFilter === 'ampla') return simulatedQueue.filter((s) => s.slotType === 'Ampla')
    if (queueFilter === 'negro') return simulatedQueue.filter((s) => s.slotType === 'Negro')
    if (queueFilter === 'pcd') return simulatedQueue.filter((s) => s.slotType === 'PcD')
    return simulatedQueue
  }, [simulatedQueue, queueFilter])

  // Presets requested by user: 500, 750, 816, 1000
  const t2Presets = [
    { label: '500 vagas', value: 500 },
    { label: '750 vagas', value: 750 },
    { label: '816 vagas', value: 816 },
    { label: '1000 vagas', value: 1000 },
  ]

  const provaoPresets = [
    { label: 'Corte (70)', value: 70 },
    { label: 'Mediano (85)', value: 85 },
    { label: 'Média T1 (91.6)', value: 91.6 },
    { label: 'Destaque (98)', value: 98 },
    { label: 'Gabarito (100)', value: 100 },
  ]

  // Scroll to target candidate row in the simulated queue
  const handleScrollToTarget = () => {
    if (!simulation?.simulatedSlotInT2) return
    const targetSlot = simulation.simulatedSlotInT2
    if (targetSlot > queueDisplayLimit) {
      setQueueDisplayLimit(Math.min(targetSlot + 30, t2Size))
    }
    setQueueFilter('all')
    setTimeout(() => {
      const el = document.getElementById(`t2-slot-${targetSlot}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 150)
  }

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
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-20 md:pb-12">
      {/* Header Banner */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-sea/10 text-sea">
          <span>Simulador da 2ª Turma</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
          Projeção de Lotação na 2ª Turma (T2)
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
          Veja a sua posição real na fila da T2 e simule o impacto de diferentes notas no provão da AESP para a ordem de escolha de vagas.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs space-y-3">
        <label className="block text-xs font-bold text-ink uppercase tracking-wider">
          Pesquisar candidato
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Nome ou número de inscrição..."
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

      {/* When a candidate IS selected */}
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
                className="self-start sm:self-center text-xs font-semibold text-slate-400 hover:text-slate-700 hover:underline cursor-pointer"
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
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <CheckCircle2 className="w-4 h-4 text-sea shrink-0" />
                  <span>
                    Pra você entrar na T2: <strong>Turma de pelo menos {selectedCandidate.min_vagas_t2} vagas</strong>.
                  </span>
                  <a
                    href={`https://lucas-gno.github.io/mesmo-barco/#/candidato/${selectedCandidate.pedido}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-sea hover:text-emerald-800 hover:underline bg-sea/10 hover:bg-sea/20 px-2 py-0.5 rounded-md transition-colors shrink-0"
                    title="Ver análise completa e detalhes no Mesmo Barco"
                  >
                    <span>Ver no Mesmo Barco</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                {simulation.isCalled && (
                  <button
                    onClick={handleScrollToTarget}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sea hover:underline shrink-0 cursor-pointer"
                  >
                    <span>Ver minha vaga</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {selectedCandidate.from_vacant_quota && (
                <p className="text-[11px] text-slate-500 bg-white/90 p-2.5 rounded-lg border border-slate-200/80 leading-relaxed">
                  <strong className="text-sea">Entraria pela ampla por falta de {selectedCandidate.from_vacant_quota === 'Negro' ? 'PPP' : 'PcD'}:</strong> a lista de {selectedCandidate.from_vacant_quota === 'Negro' ? 'PPP' : 'PcD'} esgotou e a vaga remanescente reverteu para você na ordem geral (Edital nº 1 OIPCE item 5.1.6.9 / 5.2.6.1).
                </p>
              )}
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
                max="1200"
                step="1"
                value={t2Size}
                onChange={(e) => setT2Size(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sea"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {t2Presets.map((preset) => (
                  <button
                    key={preset.value}
                    onClick={() => setT2Size(preset.value)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold text-center transition-all cursor-pointer ${
                      t2Size === preset.value
                        ? 'bg-sea text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {preset.label}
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
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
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
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sea/10 text-sea">
                  Simulação Estimada
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
                {/* Card 1: Posição no Segmento com Tooltip (?) */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 relative">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider relative">
                    <span>Posição na sua Lista da T2</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveTooltip(activeTooltip === 'pos' ? null : 'pos')
                      }}
                      onMouseEnter={() => setActiveTooltip('pos')}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="p-0.5 rounded-full text-slate-400 hover:text-sea hover:bg-slate-200/60 transition-colors cursor-pointer"
                      aria-label="Entenda a diferença"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>

                    {/* Popover / Tooltip */}
                    {activeTooltip === 'pos' && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-2xl z-30 pointer-events-none text-left font-normal normal-case">
                        <p className="font-bold text-emerald-400 mb-0.5">Posição na Lista</p>
                        Sua colocação individual apenas dentro da sua concorrência direta (Ampla, Cota Negro ou PcD) na fila da T2.
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900" />
                      </div>
                    )}
                  </div>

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
                    {simulation.deltaPosInSegment === 0 && 'Posição mantida'}
                  </p>
                </div>

                {/* Card 2: Slot Estimado de Lotação com Tooltip (?) */}
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 relative">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider relative">
                    <span>Slot Estimado de Lotação</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setActiveTooltip(activeTooltip === 'slot' ? null : 'slot')
                      }}
                      onMouseEnter={() => setActiveTooltip('slot')}
                      onMouseLeave={() => setActiveTooltip(null)}
                      className="p-0.5 rounded-full text-slate-400 hover:text-sea hover:bg-slate-200/60 transition-colors cursor-pointer"
                      aria-label="Entenda o slot de lotação"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>

                    {/* Popover / Tooltip */}
                    {activeTooltip === 'slot' && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] leading-relaxed rounded-xl shadow-2xl z-30 pointer-events-none text-left font-normal normal-case">
                        <p className="font-bold text-emerald-400 mb-0.5">Slot de Lotação</p>
                        Ordem no microfone da COGEP para escolher a delegacia. É maior que a posição porque intercala Ampla (75%), Cota Negro (20%) e PcD (5%) na fila geral.
                        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900" />
                      </div>
                    )}
                  </div>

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
                    {simulation.deltaSlotInT2 === 0 && 'Slot mantido na chamada geral'}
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

          {/* DYNAMIC T2 LOTATION QUEUE (Requested by user) - Only rendered when candidate is called */}
          {simulation.isCalled && (
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <ListOrdered className="w-5 h-5 text-sea" />
                    <h2 className="text-lg font-bold text-ink">
                      Fila de Escolha de Vagas na T2 ({t2Size} Vagas)
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Ordem de chamada alternando Ampla, Cota Negro e PcD. Todos na média histórica (91.6 pts), variando apenas o candidato pesquisado.
                  </p>
                </div>

                {/* Quick Segment Filter inside the Queue */}
                <div className="flex items-center gap-1.5 self-start sm:self-center text-xs">
                  <button
                    onClick={() => setQueueFilter('all')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                      queueFilter === 'all'
                        ? 'bg-sea text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Todos ({simulatedQueue.length})
                  </button>
                  <button
                    onClick={() => setQueueFilter('ampla')}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                      queueFilter === 'ampla'
                        ? 'bg-sea text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Ampla ({simulatedQueue.filter((s) => s.slotType === 'Ampla').length})
                  </button>
                  <button
                    onClick={() => setQueueFilter('negro')}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                      queueFilter === 'negro'
                        ? 'bg-sea text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Cota Negro ({simulatedQueue.filter((s) => s.slotType === 'Negro').length})
                  </button>
                  <button
                    onClick={() => setQueueFilter('pcd')}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                      queueFilter === 'pcd'
                        ? 'bg-sea text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    PcD ({simulatedQueue.filter((s) => s.slotType === 'PcD').length})
                  </button>
                </div>
              </div>

              {/* Desktop Table View */}
              {!isMobile && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                      <tr>
                        <th className="py-3 px-4 w-20">Slot</th>
                        <th className="py-3 px-4">Candidato</th>
                        <th className="py-3 px-4 w-32">Segmento</th>
                        <th className="py-3 px-4 text-right w-28">Concurso</th>
                        <th className="py-3 px-4 text-right w-28">Provão</th>
                        <th className="py-3 px-4 text-center w-28">Movimento</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-sans">
                      {filteredQueue.slice(0, queueDisplayLimit).map((item) => {
                        const isCotistaNaAmpla = item.isCotistaNaAmpla
                        const isPcd = item.candidate.segment === 'PcD' || item.candidate.segment === 'Negro e PcD'
                        const isNegro = item.candidate.segment === 'Negro'
                        const rankDisplay = isCotistaNaAmpla
                          ? `${item.candidate.ampla_pos}º Ampla`
                          : isPcd
                          ? `${item.candidate.pcd_pos ?? item.candidate.rank_pcd}º PcD`
                          : isNegro
                          ? `${item.candidate.negro_pos ?? item.candidate.rank_negro}º Cota`
                          : `${item.candidate.ampla_pos}º Ampla`

                        return (
                          <tr
                            key={item.slot + '-' + item.candidate.pedido}
                            id={`t2-slot-${item.slot}`}
                            className={`transition-colors ${
                              item.isTarget
                                ? 'bg-emerald-50/90 font-bold border-l-4 border-l-sea'
                                : 'hover:bg-slate-50/60'
                            }`}
                          >
                            {/* Slot */}
                            <td className="py-2.5 px-4 font-mono font-bold text-ink">
                              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${
                                item.isTarget ? 'bg-sea text-white' : 'bg-slate-100 text-slate-800'
                              }`}>
                                {item.slot}º
                              </span>
                            </td>

                            {/* Nome & Inscrição */}
                            <td className="py-2.5 px-4">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-ink">{item.candidate.name}</span>
                                {item.isTarget && (
                                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sea text-white uppercase tracking-wider">
                                    Você
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] font-mono text-slate-400">
                                Inscrição: #{item.candidate.pedido}
                              </span>
                            </td>

                            {/* Segmento */}
                            <td className="py-2.5 px-4">
                              {item.isCotistaNaAmpla ? (
                                <Badge variant="teal" size="sm" title="Cotista com nota de ampla concorreu na ampla sem consumir cota (Edital 5.2.6)">
                                  Ampla (cotista pela nota)
                                </Badge>
                              ) : item.fromVacantQuota ? (
                                <Badge variant="teal" size="sm" title={`Entraria pela ampla por falta de ${item.fromVacantQuota === 'Negro' ? 'PPP' : 'PcD'}`}>
                                  {`Ampla (falta de ${item.fromVacantQuota === 'Negro' ? 'PPP' : 'PcD'})`}
                                </Badge>
                              ) : isPcd ? (
                                <Badge variant="gold" size="sm">Cota PcD</Badge>
                              ) : isNegro ? (
                                <Badge variant="purple" size="sm">Cota Negro</Badge>
                              ) : (
                                <Badge variant="neutral" size="sm">Ampla</Badge>
                              )}
                            </td>

                            {/* Concurso */}
                            <td className="py-2.5 px-4 text-right font-mono font-medium text-slate-700">
                              <div>{item.candidate.score_concurso.toFixed(2)}</div>
                              <span className="text-[10px] text-slate-400">{rankDisplay}</span>
                            </td>

                            {/* Provão */}
                            <td className="py-2.5 px-4 text-right font-mono font-bold text-sea">
                              <div>{item.provaoScore.toFixed(1)}</div>
                              <span className="text-[10px] text-slate-400">/ 100 pts</span>
                            </td>

                            {/* Movimento */}
                            <td className="py-2.5 px-4 text-center">
                              {item.deltaVsBase > 0 && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                  <TrendingUp className="w-3 h-3" /> +{item.deltaVsBase}
                                </span>
                              )}
                              {item.deltaVsBase < 0 && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                                  <TrendingDown className="w-3 h-3" /> {item.deltaVsBase}
                                </span>
                              )}
                              {item.deltaVsBase === 0 && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-200">
                                  <Minus className="w-3 h-3" /> 0
                                </span>
                              )}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Mobile Cards View */}
              {isMobile && (
                <div className="space-y-2">
                  {filteredQueue.slice(0, queueDisplayLimit).map((item) => {
                    const isPcd = item.candidate.segment === 'PcD' || item.candidate.segment === 'Negro e PcD'
                    const isNegro = item.candidate.segment === 'Negro'
                    const rankDisplay = isPcd
                      ? `${item.candidate.pcd_pos ?? item.candidate.rank_pcd}º PcD`
                      : isNegro
                      ? `${item.candidate.negro_pos ?? item.candidate.rank_negro}º Cota`
                      : `${item.candidate.ampla_pos}º Ampla`

                    return (
                      <div
                        key={item.slot + '-' + item.candidate.pedido}
                        id={`t2-slot-${item.slot}`}
                        className={`p-3 rounded-xl border transition-all ${
                          item.isTarget
                            ? 'bg-emerald-50/90 border-sea border-2 shadow-xs'
                            : 'bg-white/90 border-slate-200/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2.5">
                          {/* Left: Slot & Details */}
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <div className={`flex flex-col items-center justify-center w-10 h-10 rounded-lg shrink-0 font-mono font-bold text-xs ${
                              item.isTarget ? 'bg-sea text-white' : 'bg-slate-100 text-slate-800'
                            }`}>
                              {item.slot}º
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <h3 className="text-sm font-bold text-ink truncate">
                                  {item.candidate.name}
                                </h3>
                                {item.isTarget && (
                                  <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-sea text-white uppercase tracking-wider shrink-0">
                                    Você
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-1 mt-0.5">
                                <span className="text-[11px] font-mono text-slate-400">
                                  #{item.candidate.pedido}
                                </span>
                                {item.isCotistaNaAmpla ? (
                                  <Badge variant="teal" size="sm">Ampla (cotista)</Badge>
                                ) : item.fromVacantQuota ? (
                                  <Badge variant="teal" size="sm">{`Ampla (${item.fromVacantQuota === 'Negro' ? 'PPP' : 'PcD'})`}</Badge>
                                ) : isPcd ? (
                                  <Badge variant="gold" size="sm">PcD</Badge>
                                ) : isNegro ? (
                                  <Badge variant="purple" size="sm">Negro</Badge>
                                ) : (
                                  <Badge variant="neutral" size="sm">Ampla</Badge>
                                )}
                                <span className="text-[10px] text-slate-400 font-mono">
                                  {rankDisplay}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Right: Provão and Movement */}
                          <div className="flex flex-col items-end shrink-0 text-right pl-2">
                            <div className="flex items-baseline gap-1">
                              <span className="text-sm font-bold text-sea font-mono">
                                {item.provaoScore.toFixed(1)}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">pts</span>
                            </div>
                            <span className="text-[10px] text-slate-400 -mt-0.5 mb-0.5">Provão</span>

                            <div>
                              {item.deltaVsBase > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200">
                                  <TrendingUp className="w-2.5 h-2.5" /> +{item.deltaVsBase}
                                </span>
                              )}
                              {item.deltaVsBase < 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded-md border border-rose-200">
                                  <TrendingDown className="w-2.5 h-2.5" /> {item.deltaVsBase}
                                </span>
                              )}
                              {item.deltaVsBase === 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-md border border-slate-200">
                                  <Minus className="w-2.5 h-2.5" /> 0
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Load More Button */}
              {queueDisplayLimit < filteredQueue.length && (
                <div className="text-center pt-2">
                  <button
                    onClick={() => setQueueDisplayLimit((prev) => Math.min(prev + 60, filteredQueue.length))}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <span>Carregar mais vagas ({queueDisplayLimit} de {filteredQueue.length})</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
