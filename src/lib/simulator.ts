import type { T2Candidate } from '../types'

export interface T2SimulationResult {
  isCalled: boolean
  minVagasNeeded: number
  segment: 'Ampla' | 'Negro' | 'PcD' | 'Negro e PcD'
  initialPosInSegment: number
  simulatedPosInSegment: number
  deltaPosInSegment: number
  initialSlotInT2: number
  simulatedSlotInT2: number
  deltaSlotInT2: number
  simulatedScore: number
  diagnostico: string
}

function getSlotForAmpla(rank: number): number {
  let aCount = 0
  let slot = 1
  while (true) {
    // Negro slots: ends with 3 or 8 (modulo 5 == 3 or 8)
    const isNegro = slot % 5 === 3 || slot % 5 === 8
    // PcD slots: slot 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205, 224, 244, 264...
    const isPcd = (slot <= 205 && slot % 20 === 5) || (slot > 205 && (slot - 4) % 20 === 0)
    if (!isNegro && !isPcd) {
      aCount++
      if (aCount === rank) return slot
    }
    slot++
  }
}

function getSlotForNegro(rank: number): number {
  return 3 + (rank - 1) * 5
}

function getSlotForPcd(rank: number): number {
  if (rank <= 11) {
    return 5 + (rank - 1) * 20
  }
  // Starting at slot 224: 224, 244, 264, 284...
  return 224 + (rank - 12) * 20
}

export function simulateT2(
  candidate: T2Candidate,
  allCandidates: T2Candidate[],
  t2Size: number = 840,
  provaoScore: number = 92.4
): T2SimulationResult {
  const minVagas = candidate.min_vagas_t2 || 1500
  const isCalled = minVagas <= t2Size

  const isPcd = candidate.segment === 'PcD' || candidate.segment === 'Negro e PcD'
  const isNegro = candidate.segment === 'Negro'

  // Segment candidates
  let listPool: T2Candidate[] = []
  let initialPos = 1

  if (isPcd) {
    listPool = allCandidates
      .filter((c) => (c.segment === 'PcD' || c.segment === 'Negro e PcD') && c.condition !== 'Sub judice' && c.pcd_pos != null)
      .sort((a, b) => (a.pcd_pos || 0) - (b.pcd_pos || 0))
    initialPos = candidate.pcd_pos || 1
  } else if (isNegro) {
    listPool = allCandidates
      .filter((c) => c.segment === 'Negro' && c.condition !== 'Sub judice' && c.negro_pos != null)
      .sort((a, b) => (a.negro_pos || 0) - (b.negro_pos || 0))
    initialPos = candidate.negro_pos || 1
  } else {
    listPool = allCandidates
      .filter((c) => c.condition !== 'Sub judice' && c.ampla_pos != null)
      .sort((a, b) => (a.ampla_pos || 0) - (b.ampla_pos || 0))
    initialPos = candidate.ampla_pos || 1
  }

  // Initial slot in T2 lotation
  let initialSlot = 1
  if (isPcd) initialSlot = getSlotForPcd(initialPos)
  else if (isNegro) initialSlot = getSlotForNegro(initialPos)
  else initialSlot = getSlotForAmpla(initialPos)

  // Candidate's simulated score with 15:1 weighting
  const simulatedScore = Number((candidate.score_concurso + provaoScore / 15.0).toFixed(3))

  // Simulate peers with baseline provão average (92.4 pts, exactly the T1 average)
  const scoredPeers = listPool.map((peer) => {
    if (peer.pedido === candidate.pedido) {
      return { pedido: peer.pedido, score: simulatedScore }
    }
    const peerScore = Number((peer.score_concurso + 92.4 / 15.0).toFixed(3))
    return { pedido: peer.pedido, score: peerScore }
  })

  // Rank in segment by score descending
  scoredPeers.sort((a, b) => b.score - a.score)
  const simulatedPos = scoredPeers.findIndex((p) => p.pedido === candidate.pedido) + 1
  const deltaPos = initialPos - simulatedPos

  // Simulated slot in T2 lotation
  let simulatedSlot = 1
  if (isPcd) simulatedSlot = getSlotForPcd(simulatedPos)
  else if (isNegro) simulatedSlot = getSlotForNegro(simulatedPos)
  else simulatedSlot = getSlotForAmpla(simulatedPos)

  const deltaSlot = initialSlot - simulatedSlot

  let diagnostico = ''
  if (!isCalled) {
    diagnostico = `Para uma turma de ${t2Size} vagas, sua posição atual não seria chamada (você precisa de pelo menos ${minVagas} vagas na T2).`
  } else if (deltaPos > 0) {
    diagnostico = `Excelente! Com ${provaoScore.toFixed(1)} no provão, você ultrapassa concorrentes diretos e ganha ${deltaPos} posições no seu segmento, saltando ${deltaSlot} vagas à frente na ordem de escolha de lotação.`
  } else if (deltaPos < 0) {
    diagnostico = `Atenção: uma nota de ${provaoScore.toFixed(1)} fica abaixo da média da turma, fazendo você perder ${Math.abs(deltaPos)} posições no segmento e recuar ${Math.abs(deltaSlot)} lugares na escolha de vagas.`
  } else {
    diagnostico = `Com nota ${provaoScore.toFixed(1)} (alinhada à média da turma), você mantém sua posição estável no segmento e no slot de escolha de vagas.`
  }

  return {
    isCalled,
    minVagasNeeded: minVagas,
    segment: candidate.segment,
    initialPosInSegment: initialPos,
    simulatedPosInSegment: simulatedPos,
    deltaPosInSegment: deltaPos,
    initialSlotInT2: initialSlot,
    simulatedSlotInT2: simulatedSlot,
    deltaSlotInT2: deltaSlot,
    simulatedScore,
    diagnostico,
  }
}
