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

export interface T2SimulatedSlot {
  slot: number
  slotType: 'Ampla' | 'Negro' | 'PcD'
  candidate: T2Candidate
  provaoScore: number
  simulatedScore: number
  deltaVsBase: number
  isTarget: boolean
}

export function buildT2SimulatedQueue(
  allCandidates: T2Candidate[],
  t2Size: number = 816,
  targetCandidate: T2Candidate | null = null,
  provaoScore: number = 92.0
): T2SimulatedSlot[] {
  const BASELINE_PROVAO = 92.0
  const nonSubJudice = allCandidates.filter((c) => c.condition !== 'Sub judice')

  const getPools = (targetPed: number | null, score: number) => {
    const scored = nonSubJudice.map((c) => {
      const isTarget = targetPed !== null && c.pedido === targetPed
      const pr = isTarget ? score : BASELINE_PROVAO
      const simScore = Number((c.score_concurso + pr / 15.0).toFixed(4))
      return { candidate: c, simScore, provao: pr, isTarget }
    })

    const ampla = scored
      .filter((x) => x.candidate.ampla_pos != null)
      .sort((a, b) => b.simScore - a.simScore || a.candidate.rank_geral - b.candidate.rank_geral)

    const negro = scored
      .filter((x) => x.candidate.segment === 'Negro' && x.candidate.negro_pos != null)
      .sort((a, b) => b.simScore - a.simScore || a.candidate.rank_geral - b.candidate.rank_geral)

    const pcd = scored
      .filter((x) => (x.candidate.segment === 'PcD' || x.candidate.segment === 'Negro e PcD') && x.candidate.pcd_pos != null)
      .sort((a, b) => b.simScore - a.simScore || a.candidate.rank_geral - b.candidate.rank_geral)

    return { ampla, negro, pcd }
  }

  // 1. Calculate baseline slots for everyone in the pool
  const basePools = getPools(null, BASELINE_PROVAO)
  const baseSlotMap = new Map<number, number>()
  {
    let aIdx = 0
    let nIdx = 0
    let pIdx = 0
    const maxScan = Math.max(t2Size, 1477)
    for (let slot = 1; slot <= maxScan; slot++) {
      const isNegro = slot % 5 === 3 || slot % 5 === 8
      const isPcd = (slot <= 205 && slot % 20 === 5) || (slot > 205 && (slot - 4) % 20 === 0)
      if (isPcd && pIdx < basePools.pcd.length) {
        baseSlotMap.set(basePools.pcd[pIdx].candidate.pedido, slot)
        pIdx++
      } else if (isNegro && nIdx < basePools.negro.length) {
        baseSlotMap.set(basePools.negro[nIdx].candidate.pedido, slot)
        nIdx++
      } else if (aIdx < basePools.ampla.length) {
        baseSlotMap.set(basePools.ampla[aIdx].candidate.pedido, slot)
        aIdx++
      } else {
        break
      }
    }
  }

  // 2. Active simulated pools with targetCandidate's provaoScore
  const activePools = getPools(targetCandidate ? targetCandidate.pedido : null, provaoScore)

  const slots: T2SimulatedSlot[] = []
  let aIdx = 0
  let nIdx = 0
  let pIdx = 0

  for (let slot = 1; slot <= t2Size; slot++) {
    const isNegro = slot % 5 === 3 || slot % 5 === 8
    const isPcd = (slot <= 205 && slot % 20 === 5) || (slot > 205 && (slot - 4) % 20 === 0)
    let cData: { candidate: T2Candidate; simScore: number; provao: number; isTarget: boolean } | null = null
    let slotType: 'Ampla' | 'Negro' | 'PcD' = 'Ampla'

    if (isPcd && pIdx < activePools.pcd.length) {
      cData = activePools.pcd[pIdx]
      pIdx++
      slotType = 'PcD'
    } else if (isNegro && nIdx < activePools.negro.length) {
      cData = activePools.negro[nIdx]
      nIdx++
      slotType = 'Negro'
    } else if (aIdx < activePools.ampla.length) {
      cData = activePools.ampla[aIdx]
      aIdx++
      slotType = 'Ampla'
    } else {
      break
    }

    const baseSlot = baseSlotMap.get(cData.candidate.pedido) ?? slot
    const delta = baseSlot - slot

    slots.push({
      slot,
      slotType,
      candidate: cData.candidate,
      provaoScore: cData.provao,
      simulatedScore: cData.simScore,
      deltaVsBase: delta,
      isTarget: cData.isTarget,
    })
  }

  return slots
}
