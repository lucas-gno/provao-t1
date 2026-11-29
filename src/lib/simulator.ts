import type { T2Candidate } from '../types'

export const BASELINE_PROVAO = 91.6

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

export interface T2SimulatedSlot {
  slot: number
  slotType: 'Ampla' | 'Negro' | 'PcD'
  candidate: T2Candidate
  provaoScore: number
  simulatedScore: number
  deltaVsBase: number
  isTarget: boolean
  posInSegment: number
  isCotistaNaAmpla?: boolean
  fromVacantQuota?: 'PcD' | 'Negro' | null
}

function isNegroSlot(slot: number): boolean {
  return slot % 5 === 3 || slot % 5 === 8
}

function isPcdSlot(slot: number): boolean {
  return slot % 20 === 5
}

interface ScoredCandidate {
  candidate: T2Candidate
  simScore: number
  provao: number
  isTarget: boolean
  initialPos: number
}

function preparePools(
  allCandidates: T2Candidate[],
  targetPedido: number | null,
  targetScore: number
) {
  const scoreCandidate = (c: T2Candidate): ScoredCandidate => {
    const isTarget = targetPedido !== null && c.pedido === targetPedido
    const pr = isTarget ? targetScore : BASELINE_PROVAO
    const simScore = Number((c.score_concurso + pr / 15.0).toFixed(4))
    const isNegroTrack = c.entry_list === 'Negro' || (!c.entry_list && c.segment === 'Negro')
    const isPcdTrack = c.entry_list === 'PcD' || (!c.entry_list && (c.segment === 'PcD' || c.segment === 'Negro e PcD'))
    const initialPos = isPcdTrack
      ? c.pcd_pos || 1
      : isNegroTrack
      ? c.negro_pos || 1
      : c.ampla_pos || c.rank_geral || 1

    return {
      candidate: c,
      simScore,
      provao: pr,
      isTarget,
      initialPos,
    }
  }

  // Strictly partitioned by their designated competitive track per statutory quota rules
  const pcdPool = allCandidates
    .filter((c) => (c.entry_list === 'PcD' || (!c.entry_list && (c.segment === 'PcD' || c.segment === 'Negro e PcD'))) && c.condition !== 'Sub judice' && c.pcd_pos != null)
    .map(scoreCandidate)

  const negroPool = allCandidates
    .filter((c) => (c.entry_list === 'Negro' || (!c.entry_list && c.segment === 'Negro')) && c.condition !== 'Sub judice' && c.negro_pos != null)
    .map(scoreCandidate)

  const amplaPool = allCandidates
    .filter((c) => (c.entry_list === 'Ampla' || (!c.entry_list && c.segment === 'Ampla')) && c.condition !== 'Sub judice' && c.ampla_pos != null)
    .map(scoreCandidate)

  // Sort: higher simScore first. If equal score, preserve original contest order (initialPos)
  const sortFn = (a: ScoredCandidate, b: ScoredCandidate) => {
    if (Math.abs(b.simScore - a.simScore) > 0.0001) {
      return b.simScore - a.simScore
    }
    return a.initialPos - b.initialPos
  }

  pcdPool.sort(sortFn)
  negroPool.sort(sortFn)
  amplaPool.sort(sortFn)

  return { pcdPool, negroPool, amplaPool }
}

export function buildT2SimulatedQueue(
  allCandidates: T2Candidate[],
  t2Size: number = 500,
  targetCandidate: T2Candidate | null = null,
  provaoScore: number = BASELINE_PROVAO
): T2SimulatedSlot[] {
  // 1. Calculate baseline slots for everyone (where everyone has BASELINE_PROVAO 91.6)
  const basePools = preparePools(allCandidates, null, BASELINE_PROVAO)
  const baseSlotMap = new Map<number, number>()
  {
    let aIdx = 0
    let nIdx = 0
    let pIdx = 0
    const maxScan = 1430
    for (let slot = 1; slot <= maxScan; slot++) {
      if (isPcdSlot(slot) && pIdx < basePools.pcdPool.length) {
        baseSlotMap.set(basePools.pcdPool[pIdx].candidate.pedido, slot)
        pIdx++
      } else if (isNegroSlot(slot) && nIdx < basePools.negroPool.length) {
        baseSlotMap.set(basePools.negroPool[nIdx].candidate.pedido, slot)
        nIdx++
      } else if (aIdx < basePools.amplaPool.length) {
        baseSlotMap.set(basePools.amplaPool[aIdx].candidate.pedido, slot)
        aIdx++
      } else if (nIdx < basePools.negroPool.length) {
        baseSlotMap.set(basePools.negroPool[nIdx].candidate.pedido, slot)
        nIdx++
      } else if (pIdx < basePools.pcdPool.length) {
        baseSlotMap.set(basePools.pcdPool[pIdx].candidate.pedido, slot)
        pIdx++
      } else {
        break
      }
    }
  }

  // 2. Build active queue with targetCandidate's provaoScore
  const activePools = preparePools(
    allCandidates,
    targetCandidate ? targetCandidate.pedido : null,
    provaoScore
  )

  const slots: T2SimulatedSlot[] = []
  let aIdx = 0
  let nIdx = 0
  let pIdx = 0

  for (let slot = 1; slot <= t2Size; slot++) {
    let item: ScoredCandidate | null = null
    let slotType: 'Ampla' | 'Negro' | 'PcD' = 'Ampla'
    let posInSegment = 1

    if (isPcdSlot(slot) && pIdx < activePools.pcdPool.length) {
      item = activePools.pcdPool[pIdx]
      pIdx++
      posInSegment = pIdx
      slotType = 'PcD'
    } else if (isNegroSlot(slot) && nIdx < activePools.negroPool.length) {
      item = activePools.negroPool[nIdx]
      nIdx++
      posInSegment = nIdx
      slotType = 'Negro'
    } else if (aIdx < activePools.amplaPool.length) {
      item = activePools.amplaPool[aIdx]
      aIdx++
      posInSegment = aIdx
      slotType = 'Ampla'
    } else if (nIdx < activePools.negroPool.length) {
      item = activePools.negroPool[nIdx]
      nIdx++
      posInSegment = nIdx
      slotType = 'Negro'
    } else if (pIdx < activePools.pcdPool.length) {
      item = activePools.pcdPool[pIdx]
      pIdx++
      posInSegment = pIdx
      slotType = 'PcD'
    } else {
      break
    }

    const baseSlot = baseSlotMap.get(item.candidate.pedido) ?? slot
    const deltaVsBase = baseSlot - slot

    const isCotistaNaAmpla = item.candidate.segment !== 'Ampla' && slotType === 'Ampla'
    const fromVacantQuota = item.candidate.from_vacant_quota || null

    slots.push({
      slot,
      slotType,
      candidate: item.candidate,
      provaoScore: item.provao,
      simulatedScore: item.simScore,
      deltaVsBase,
      isTarget: item.isTarget,
      posInSegment,
      isCotistaNaAmpla,
      fromVacantQuota,
    })
  }

  return slots
}

export function simulateT2(
  candidate: T2Candidate,
  allCandidates: T2Candidate[],
  t2Size: number = 500,
  provaoScore: number = BASELINE_PROVAO
): T2SimulationResult {
  const minVagas = candidate.min_vagas_t2 || 1500
  const isCalled = minVagas <= t2Size

  const isNegro = candidate.entry_list === 'Negro' || (!candidate.entry_list && candidate.segment === 'Negro')
  const isPcd = candidate.entry_list === 'PcD' || (!candidate.entry_list && (candidate.segment === 'PcD' || candidate.segment === 'Negro e PcD'))

  const initialPos = isPcd
    ? candidate.pcd_pos || 1
    : isNegro
    ? candidate.negro_pos || 1
    : candidate.ampla_pos || candidate.rank_geral || 1

  // Use the exact same pool preparation as the queue
  const activePools = preparePools(allCandidates, candidate.pedido, provaoScore)
  const pool = isPcd ? activePools.pcdPool : isNegro ? activePools.negroPool : activePools.amplaPool

  const simulatedPos = pool.findIndex((p) => p.candidate.pedido === candidate.pedido) + 1
  const deltaPosInSegment = initialPos - simulatedPos

  // Build the simulated queue up to 1430 to get exact simulated slot and initial slot
  const fullQueue = buildT2SimulatedQueue(allCandidates, 1430, candidate, provaoScore)
  const baselineQueue = buildT2SimulatedQueue(allCandidates, 1430, null, BASELINE_PROVAO)

  const currentSlotObj = fullQueue.find((s) => s.candidate.pedido === candidate.pedido)
  const baseSlotObj = baselineQueue.find((s) => s.candidate.pedido === candidate.pedido)

  const initialSlot = baseSlotObj?.slot || 1
  const simulatedSlot = currentSlotObj?.slot || 1
  const deltaSlotInT2 = initialSlot - simulatedSlot

  const simulatedScore = Number((candidate.score_concurso + provaoScore / 15.0).toFixed(3))

  let diagnostico = ''
  if (!isCalled) {
    diagnostico = `Para uma turma de ${t2Size} vagas, sua posição atual não entraria. Você precisa de uma turma de pelo menos ${minVagas} vagas para ser convocado.`
  } else if (deltaSlotInT2 > 0) {
    diagnostico = `Excelente! Com ${provaoScore.toFixed(1)} no provão (acima da média da T1), você avança ${deltaPosInSegment} posições na sua lista e sobe ${deltaSlotInT2} vagas à frente na ordem de escolha de lotação.`
  } else if (deltaSlotInT2 < 0) {
    diagnostico = `Atenção: uma nota de ${provaoScore.toFixed(1)} fica abaixo da média da turma, fazendo você perder ${Math.abs(deltaPosInSegment)} posições no segmento e recuar ${Math.abs(deltaSlotInT2)} lugares na escolha de vagas.`
  } else {
    diagnostico = `Com nota ${provaoScore.toFixed(1)} (igual à média da turma), você mantém sua posição exata no segmento e no slot de escolha de vagas.`
  }

  return {
    isCalled,
    minVagasNeeded: minVagas,
    segment: candidate.segment,
    initialPosInSegment: initialPos,
    simulatedPosInSegment: simulatedPos,
    deltaPosInSegment,
    initialSlotInT2: initialSlot,
    simulatedSlotInT2: simulatedSlot,
    deltaSlotInT2,
    simulatedScore,
    diagnostico,
  }
}
