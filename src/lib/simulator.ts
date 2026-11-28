import type { ConvocadoMaster, T2Candidate } from '../types'

export interface SimulationResult {
  simulatedScore: number
  simulatedRankInSegment: number
  simulatedGlobalSlot: number
  relativeToT1Cutoff: {
    passedT1Level: boolean
    differenceFromT1Median: number
  }
  diagnostico: string
}

export function simulateT2Lotação(
  candidate: T2Candidate,
  provaoScore: number,
  t1Convocados: ConvocadoMaster[]
): SimulationResult {
  // Score formula: Concurso + Provão / 15
  const simulatedScore = Number((candidate.score_total + provaoScore / 15.0).toFixed(3))

  const seg = candidate.segment || 'Ampla'
  const isNegro = seg.includes('Negro')
  const isPcd = seg.includes('PcD')

  // Filter T1 cohort by segment to benchmark
  const t1InSeg = t1Convocados.filter((c) => {
    if (isPcd) return c.segmento === 'PcD' || c.segmento === 'Negro e PcD'
    if (isNegro) return c.segmento === 'Negro' || c.segmento === 'Negro e PcD'
    return c.segmento === 'Ampla'
  })

  // Count how many T1 candidates had a higher score in the segment
  const higherCount = t1InSeg.filter(
    (c) => c.calculo_final.nota_ponderada_15_para_1 > simulatedScore
  ).length

  const simulatedRankInSegment = higherCount + 1

  // Project into alternating quota slot
  let simulatedGlobalSlot = 1
  if (isPcd) {
    // 5% slot: 5, 25, 65, 85, 105...
    simulatedGlobalSlot = 5 + (simulatedRankInSegment - 1) * 20
  } else if (isNegro) {
    // 20% slot: 3, 8, 13, 18, 23...
    simulatedGlobalSlot = 3 + (simulatedRankInSegment - 1) * 5
  } else {
    // Ampla slot
    let aCount = 0
    let slot = 1
    while (aCount < simulatedRankInSegment) {
      const isNegroSlot = slot % 5 === 3 || slot % 5 === 8
      const isPcdSlot = slot % 20 === 5
      if (!isNegroSlot && !isPcdSlot) {
        aCount++
        if (aCount === simulatedRankInSegment) {
          simulatedGlobalSlot = slot
          break
        }
      }
      slot++
    }
  }

  const t1Scores = t1InSeg.map((c) => c.calculo_final.nota_ponderada_15_para_1)
  const medianScore = t1Scores[Math.floor(t1Scores.length / 2)] || 110
  const diffFromMedian = Number((simulatedScore - medianScore).toFixed(2))

  let diagnostico = ''
  if (provaoScore >= 95) {
    diagnostico = `Desempenho excelente no provão (${provaoScore} pts). Você ganharia posições cruciais nos desempates da sua faixa de nota de concurso.`
  } else if (provaoScore >= 88) {
    diagnostico = `Desempenho sólido (${provaoScore} pts), alinhado com a média dos aprovados da T1. Sua classificação seria mantida estável.`
  } else {
    diagnostico = `Atenção: nota de ${provaoScore} pts ficaria abaixo da média da T1 (~92 pts). Pela ponderação 15:1, candidatos com notas parecidas no concurso ultrapassariam você.`
  }

  return {
    simulatedScore,
    simulatedRankInSegment,
    simulatedGlobalSlot,
    relativeToT1Cutoff: {
      passedT1Level: provaoScore >= 70,
      differenceFromT1Median: diffFromMedian,
    },
    diagnostico,
  }
}
