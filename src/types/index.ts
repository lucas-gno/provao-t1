export interface ConcursoScores {
  nota_total: number
  objetiva: number
  discursiva: number
  lingua_portuguesa?: number
  raciocinio_logico?: number
  legislacao_estadual?: number
  rank_geral?: number
  rank_negro?: number | null
  rank_pcd?: number | null
  rank_display?: string
}

export interface ProvaoData {
  nota_total: number
  situacao: string
  disciplinas: Record<string, number>
}

export interface CalculoFinal {
  soma_bruta_concurso_mais_provao: number
  nota_ponderada_15_para_1: number
  nota_ponderada_escala_10: number
}

export interface ComparativoPosicoes {
  posicao_real_lotacao: number
  posicao_concurso_segmento?: number
  posicao_real_segmento?: number
  delta_vs_concurso: number
}

export interface ConvocadoMaster {
  posicao_convocacao: number
  posicao_oficial_cogep?: number
  pedido: number
  nome: string
  segmento: 'Ampla' | 'Negro' | 'PcD' | 'Negro e PcD'
  segment?: string
  condicao?: string
  slot_tipo: string
  is_cotista_na_ampla?: boolean
  data_nascimento?: string
  concurso: ConcursoScores
  provao: ProvaoData
  calculo_final: CalculoFinal
  comparativo_posicoes: ComparativoPosicoes
  diagnostico_explicativo: string
}

export interface T2Candidate {
  pedido: number
  name: string
  segment: 'Ampla' | 'Negro' | 'PcD' | 'Negro e PcD'
  condition: string
  score_concurso: number
  rank_geral: number
  rank_negro: number | null
  rank_pcd: number | null
  ampla_pos: number | null
  negro_pos: number | null
  pcd_pos: number | null
  min_vagas_t2: number | null
  entry_list?: 'Ampla' | 'Negro' | 'PcD' | null
  from_vacant_quota?: 'PcD' | 'Negro' | null
}
