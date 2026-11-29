import { useState, useMemo } from 'react'
import { useData } from '../lib/data'
import { usePlatform } from '../lib/platform'
import type { ConvocadoMaster } from '../types'
import { MobileCandidateCard } from '../components/mobile/MobileCandidateCard'
import { MobileCandidateSheet } from '../components/mobile/MobileCandidateSheet'
import { DesktopDataGrid } from '../components/desktop/DesktopDataGrid'
import { DesktopSideDrawer } from '../components/desktop/DesktopSideDrawer'
import { Search, X, Users, Award, TrendingUp, TrendingDown } from 'lucide-react'

type FilterType = 'all' | 'ampla' | 'negro' | 'pcd' | 'up' | 'down' | 'equal'

export function LotacaoView() {
  const { convocados, loading, error, search } = useData()
  const { isMobile } = usePlatform()

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<FilterType>('all')
  const [selectedConvocado, setSelectedConvocado] = useState<ConvocadoMaster | null>(null)
  const [displayLimit, setDisplayLimit] = useState(40)

  // Dynamic segment & quota counts
  const counts = useMemo(() => {
    let ampla = 0
    let negro = 0
    let pcd = 0
    for (const c of convocados) {
      if (c.slot_tipo?.includes('Ampla') || c.is_cotista_na_ampla || c.segmento === 'Ampla') ampla++
      else if (c.slot_tipo?.includes('Negro') || (!c.is_cotista_na_ampla && c.segmento === 'Negro')) negro++
      else if (c.slot_tipo?.includes('PcD') || (!c.is_cotista_na_ampla && (c.segmento === 'PcD' || c.segmento === 'Negro e PcD'))) pcd++
    }
    return { ampla, negro, pcd }
  }, [convocados])

  // 1. Search filtering
  const searchedCandidates = useMemo(() => {
    return search(query)
  }, [search, query])

  // 2. Chip filtering & automatic sorting for up/down
  const filteredCandidates = useMemo(() => {
    const list = searchedCandidates.filter((c) => {
      if (filter === 'all') return true
      if (filter === 'ampla') return c.slot_tipo?.includes('Ampla') || c.is_cotista_na_ampla || c.segmento === 'Ampla'
      if (filter === 'negro') return c.slot_tipo?.includes('Negro') || (!c.is_cotista_na_ampla && c.segmento === 'Negro')
      if (filter === 'pcd') return c.slot_tipo?.includes('PcD') || (!c.is_cotista_na_ampla && (c.segmento === 'PcD' || c.segmento === 'Negro e PcD'))
      if (filter === 'up') return c.comparativo_posicoes.delta_vs_concurso > 0
      if (filter === 'down') return c.comparativo_posicoes.delta_vs_concurso < 0
      if (filter === 'equal') return c.comparativo_posicoes.delta_vs_concurso === 0
      return true
    })

    // If 'up' filter is selected, sort from highest positive delta (+27) down to smallest (+1)
    if (filter === 'up') {
      return [...list].sort(
        (a, b) => b.comparativo_posicoes.delta_vs_concurso - a.comparativo_posicoes.delta_vs_concurso
      )
    }

    // If 'down' filter is selected, sort from biggest drop (-35) up to smallest (-1)
    if (filter === 'down') {
      return [...list].sort(
        (a, b) => a.comparativo_posicoes.delta_vs_concurso - b.comparativo_posicoes.delta_vs_concurso
      )
    }

    return list
  }, [searchedCandidates, filter])

  // Mobile candidate slice for high-performance rendering
  const mobileVisibleCandidates = useMemo(() => {
    if (query.trim() || filter !== 'all') return filteredCandidates
    return filteredCandidates.slice(0, displayLimit)
  }, [filteredCandidates, query, filter, displayLimit])

  // Navigation handlers for Desktop Side Drawer
  const currentIndex = useMemo(() => {
    if (!selectedConvocado) return -1
    return filteredCandidates.findIndex(
      (c) => c.posicao_convocacao === selectedConvocado.posicao_convocacao
    )
  }, [selectedConvocado, filteredCandidates])

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < filteredCandidates.length - 1) {
      setSelectedConvocado(filteredCandidates[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedConvocado(filteredCandidates[currentIndex - 1])
    }
  }

  // Summary stats
  const stats = useMemo(() => {
    if (convocados.length === 0) return { avgScore: 0, maxUp: 0, maxDown: 0 }
    let sumProv = 0
    let maxU = 0
    let maxD = 0
    for (const c of convocados) {
      sumProv += c.provao.nota_total
      const d = c.comparativo_posicoes.delta_vs_concurso
      if (d > maxU) maxU = d
      if (d < maxD) maxD = d
    }
    return {
      avgScore: (sumProv / convocados.length).toFixed(1),
      maxUp: maxU,
      maxDown: Math.abs(maxD),
    }
  }, [convocados])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
        <div className="w-10 h-10 border-4 border-sea/20 border-t-sea rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-600">
          Carregando lista de lotação T1 (562 convocados)...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-center max-w-lg mx-auto my-12">
        <p className="font-bold text-base">Não foi possível carregar os dados</p>
        <p className="text-xs mt-1 text-rose-600">{error}</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-20 md:pb-12">
      {/* Top Banner KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
            <Users className="w-4 h-4 text-sea" />
            <span>Convocados</span>
          </div>
          <p className="text-xl font-extrabold text-ink mt-1 font-mono">562</p>
          <p className="text-[10px] text-slate-400 mt-0.5">{counts.ampla} AC · {counts.negro} Cota · {counts.pcd} PcD</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Média Provão</span>
          </div>
          <p className="text-xl font-extrabold text-ink mt-1 font-mono">{stats.avgScore} <span className="text-xs font-normal text-slate-500">/ 100</span></p>
          <p className="text-[10px] text-slate-400 mt-0.5">Corte mín: 70.00 pts</p>
        </div>

        {/* Interactive KPI: Maior Salto */}
        <div
          onClick={() => setFilter(filter === 'up' ? 'all' : 'up')}
          className={`backdrop-blur-md rounded-2xl p-3.5 border shadow-2xs cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] tap-active ${
            filter === 'up'
              ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-500/30'
              : 'bg-white/80 border-slate-200/80 hover:border-emerald-300'
          }`}
          title="Clique para filtrar apenas quem subiu de posição"
        >
          <div className="flex items-center justify-between text-emerald-600 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              <span>Maior Salto</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded">
              Filtrar
            </span>
          </div>
          <p className="text-xl font-extrabold text-emerald-700 mt-1 font-mono">+{stats.maxUp}</p>
          <p className="text-[10px] text-emerald-600/80 mt-0.5">Posições no segmento</p>
        </div>

        {/* Interactive KPI: Maior Queda */}
        <div
          onClick={() => setFilter(filter === 'down' ? 'all' : 'down')}
          className={`backdrop-blur-md rounded-2xl p-3.5 border shadow-2xs cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] tap-active ${
            filter === 'down'
              ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-500/30'
              : 'bg-white/80 border-slate-200/80 hover:border-rose-300'
          }`}
          title="Clique para filtrar apenas quem desceu de posição"
        >
          <div className="flex items-center justify-between text-rose-500 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4" />
              <span>Maior Queda</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-rose-700 bg-rose-100/70 px-1.5 py-0.5 rounded">
              Filtrar
            </span>
          </div>
          <p className="text-xl font-extrabold text-rose-700 mt-1 font-mono">-{stats.maxDown}</p>
          <p className="text-[10px] text-rose-600/80 mt-0.5">Posições no segmento</p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-3">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nome ou inscrição..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-sm font-medium text-ink placeholder-slate-400 focus:outline-hidden focus:border-sea focus:ring-2 focus:ring-sea/10 transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* On Desktop: Sleek single-line filter toolbar (original design) */}
        {!isMobile && (
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 text-[11px] font-semibold mr-1">Filtrar:</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
                filter === 'all'
                  ? 'bg-sea text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Todos ({convocados.length})
            </button>

            <button
              onClick={() => setFilter('ampla')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
                filter === 'ampla'
                  ? 'bg-sea text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Ampla ({counts.ampla})
            </button>

            <button
              onClick={() => setFilter('negro')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
                filter === 'negro'
                  ? 'bg-sea text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Cota Negro ({counts.negro})
            </button>

            <button
              onClick={() => setFilter('pcd')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
                filter === 'pcd'
                  ? 'bg-sea text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Cota PcD ({counts.pcd})
            </button>

            <button
              onClick={() => setFilter(filter === 'up' ? 'all' : 'up')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
                filter === 'up'
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              Subiram (+)
            </button>

            <button
              onClick={() => setFilter(filter === 'down' ? 'all' : 'down')}
              className={`px-3 py-1.5 rounded-xl font-medium transition-colors shrink-0 ${
                filter === 'down'
                  ? 'bg-rose-700 text-white shadow-2xs'
                  : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200'
              }`}
            >
              Desceram (-)
            </button>
          </div>
        )}

        {/* On Mobile: Symmetrical 2-row layout */}
        {isMobile && (
          <div className="space-y-1.5 pt-1">
            {/* Row 1: Segment Filters */}
            <div className="grid grid-cols-2 gap-1.5 text-xs font-semibold">
              <button
                onClick={() => setFilter('all')}
                className={`py-2 px-3 rounded-xl transition-all ${
                  filter === 'all'
                    ? 'bg-sea text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Todos ({convocados.length})
              </button>

              <button
                onClick={() => setFilter('ampla')}
                className={`py-2 px-3 rounded-xl transition-all ${
                  filter === 'ampla'
                    ? 'bg-sea text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Ampla ({counts.ampla})
              </button>

              <button
                onClick={() => setFilter('negro')}
                className={`py-2 px-3 rounded-xl transition-all ${
                  filter === 'negro'
                    ? 'bg-sea text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Cota Negro ({counts.negro})
              </button>

              <button
                onClick={() => setFilter('pcd')}
                className={`py-2 px-3 rounded-xl transition-all ${
                  filter === 'pcd'
                    ? 'bg-sea text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Cota PcD ({counts.pcd})
              </button>
            </div>

            {/* Row 2: Movement Filters */}
            <div className="grid grid-cols-2 gap-1.5 text-xs font-semibold">
              <button
                onClick={() => setFilter(filter === 'up' ? 'all' : 'up')}
                className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  filter === 'up'
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Subiram (+)</span>
              </button>

              <button
                onClick={() => setFilter(filter === 'down' ? 'all' : 'down')}
                className={`py-2 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  filter === 'down'
                    ? 'bg-rose-700 text-white shadow-2xs'
                    : 'bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200'
                }`}
              >
                <TrendingDown className="w-3.5 h-3.5" />
                <span>Desceram (-)</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Exibindo <strong>{filteredCandidates.length}</strong> de {convocados.length} convocados
        </span>
        {query && (
          <button
            onClick={() => setQuery('')}
            className="text-sea hover:underline font-medium"
          >
            Limpar pesquisa
          </button>
        )}
      </div>

      {/* Platform-Specific Rendering */}
      {isMobile ? (
        /* Mobile List of Cards + Spring Bottom Sheet */
        <div className="space-y-2.5">
          {mobileVisibleCandidates.map((c) => (
            <MobileCandidateCard
              key={c.posicao_convocacao}
              convocado={c}
              onSelect={(cand) => setSelectedConvocado(cand)}
            />
          ))}

          {filteredCandidates.length === 0 && (
            <div className="text-center py-12 bg-white/70 rounded-2xl border border-slate-200 p-6">
              <p className="text-sm font-bold text-ink">Nenhum candidato encontrado</p>
              <p className="text-xs text-slate-500 mt-1">
                Tente buscar apenas pelo primeiro nome ou número de inscrição.
              </p>
            </div>
          )}

          {/* Load More Button for Mobile */}
          {mobileVisibleCandidates.length < filteredCandidates.length && (
            <div className="pt-2 text-center">
              <button
                onClick={() => setDisplayLimit((cur) => cur + 50)}
                className="w-full py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-2xs transition-colors"
              >
                Carregar mais convocados ({filteredCandidates.length - mobileVisibleCandidates.length} restantes)...
              </button>
            </div>
          )}

          <MobileCandidateSheet
            convocado={selectedConvocado}
            onClose={() => setSelectedConvocado(null)}
          />
        </div>
      ) : (
        /* Desktop Sortable Data Grid + Side Split-View Drawer */
        <div className="relative">
          <DesktopDataGrid
            convocados={filteredCandidates}
            selectedConvocado={selectedConvocado}
            onSelect={(cand) => setSelectedConvocado(cand)}
          />

          <DesktopSideDrawer
            convocado={selectedConvocado}
            onClose={() => setSelectedConvocado(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </div>
      )}
    </div>
  )
}
