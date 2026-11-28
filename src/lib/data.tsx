import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import type { ConvocadoMaster, FunilData, T2Candidate } from '../types'
import { createSearchIndex } from './search'
import type Fuse from 'fuse.js'

interface DataContextType {
  convocados: ConvocadoMaster[]
  funil: FunilData | null
  t2Candidates: T2Candidate[]
  loading: boolean
  error: string | null
  searchIndex: Fuse<ConvocadoMaster> | null
  search: (query: string) => ConvocadoMaster[]
}

const DataContext = createContext<DataContextType | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [convocados, setConvocados] = useState<ConvocadoMaster[]>([])
  const [funil, setFunil] = useState<FunilData | null>(null)
  const [t2Candidates, setT2Candidates] = useState<T2Candidate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadData() {
      try {
        const [resConv, resFunil, resT2] = await Promise.all([
          fetch('./data/t1_audit_master.json'),
          fetch('./data/t1_funil_completo.json'),
          fetch('./data/t2_candidates_minimal.json'),
        ])

        if (!resConv.ok) throw new Error('Falha ao carregar lista de lotação T1.')
        const dataConv: ConvocadoMaster[] = await resConv.json()
        const dataFunil: FunilData = resFunil.ok ? await resFunil.json() : null
        const dataT2: T2Candidate[] = resT2.ok ? await resT2.json() : []

        setConvocados(dataConv)
        setFunil(dataFunil)
        setT2Candidates(dataT2)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao inicializar dados.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const searchIndex = useMemo(() => {
    if (convocados.length === 0) return null
    return createSearchIndex(convocados)
  }, [convocados])

  const search = (query: string): ConvocadoMaster[] => {
    const q = query.trim()
    if (!q) return convocados
    if (!searchIndex) return []

    // If query is pure numbers, exact/prefix match by pedido
    if (/^\d+$/.test(q)) {
      return convocados.filter((c) => String(c.pedido).startsWith(q))
    }

    return searchIndex.search(q).map((res) => res.item)
  }

  return (
    <DataContext.Provider
      value={{
        convocados,
        funil,
        t2Candidates,
        loading,
        error,
        searchIndex,
        search,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData deve ser usado dentro de um DataProvider')
  return ctx
}
