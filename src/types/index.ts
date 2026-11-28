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
  posicao_teorica_apenas_concurso: number
  posicao_teorica_soma_bruta: number
  delta_vs_concurso: number
  delta_vs_soma_bruta: number
}

export interface ConvocadoMaster {
  posicao_convocacao: number
  pedido: number
  nome: string
  segmento: 'Ampla' | 'Negro' | 'PcD' | 'Negro e PcD'
  segment?: string
  condicao?: string
  slot_tipo: string
  data_nascimento?: string
  concurso: ConcursoScores
  provao: ProvaoData
  calculo_final: CalculoFinal
  comparativo_posicoes: ComparativoPosicoes
  diagnostico_explicativo: string
}

export interface FunilData {
  etapa_1_convocacao_inicial: {
    total_convocados_mapeados: number
    vagas_imediatas: number
    cadastro_reserva_t1: number
    chamada_complementar: number
    evasao_pre_provao: number
    taxa_evasao_pre_provao_pct: number
  }
  etapa_2_provao_regular_p1: {
    total_inscritos_p1: number
    presentes_p1: number
    faltosos_p1: number
    aprovados_p1: number
    taxa_aprovacao_p1_pct: number
    reprovados_disciplina_p1: number
    reprovados_perfil_total_p1: number
  }
  etapa_3_provao_segunda_chamada_p2: {
    total_inscritos_p2: number
    aprovados_p2: number
    reprovados_p2: number
    taxa_aprovacao_p2_pct: number
  }
  etapa_4_convocacao_lotacao: {
    total_convocados_lotacao: number
    aprovados_p1_nao_convocados_count: number
    aprovados_p1_nao_convocados_lista: Array<{
      pedido: number
      name: string
      total: number
    }>
    pendentes_segunda_chamada_p2: number
  }
}

export interface T2Candidate {
  pedido: number
  name: string
  segment?: string
  rank_geral?: number
  score_total: number
  in_remaining_queue?: boolean
}
