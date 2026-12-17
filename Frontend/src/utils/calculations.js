import {
  COMMITTED_CAPACITY_DISCOUNT,
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  WORKLOAD_TYPES,
} from '../constants/providers'
import { MODEL_PRICING_CATALOG, getModelById } from '../data/mockPricingCatalog'

const CACHE_HIT_EFFICIENCY = 0.85

function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max)
}

function computeModelBaselineCost(model, monthlyInputTokens, monthlyOutputTokens) {
  const inputCost = (monthlyInputTokens / 1_000_000) * model.inputPer1M
  const outputCost = (monthlyOutputTokens / 1_000_000) * model.outputPer1M
  return {
    inputCost,
    outputCost,
    total: inputCost + outputCost,
  }
}

function getTierBadgeLabel(tier) {
  if (tier === 'frontier') return 'Frontier'
  if (tier === 'mid-tier') return 'Mid-Tier'
  return 'Economy'
}

function buildRecommendationSentence({
  currentModel,
  recommendedModel,
  downgradeSavings,
  cachingSavings,
  batchSavings,
  routingSavings,
}) {
  const parts = []
  if (recommendedModel.id !== currentModel.id && downgradeSavings > 0.5) {
    parts.push(`Switch from ${currentModel.name} to ${recommendedModel.name}`)
  } else {
    parts.push(`Keep ${recommendedModel.name}`)
  }

  const levers = []
  if (cachingSavings > 0.5) levers.push('prompt caching')
  if (batchSavings > 0.5) levers.push('24h batch processing')
  if (routingSavings > 0.5) levers.push('intelligent complexity routing')

  if (levers.length > 0) {
    return `${parts[0]} and enable ${levers.join(', ')} to capture the remaining unit-cost reduction.`
  }
  if (recommendedModel.id === currentModel.id) {
    return `${currentModel.name} is already cost-aligned with your quality constraint; minimal additional savings are available.`
  }
  return `${parts[0]} to lower per-token spend while staying within your target quality tier.`
}

export function analyzeSingleWorkload(workload) {
  const currentModel = getModelById(workload.modelId)
  const providerObj = PROVIDERS.find((p) => p.id === workload.provider) || PROVIDERS[0]
  const workloadTypeObj =
    WORKLOAD_TYPES.find((t) => t.id === workload.workloadType) || WORKLOAD_TYPES[0]
  const qualityObj =
    QUALITY_REQUIREMENTS.find((q) => q.id === workload.qualityRequirement) ||
    QUALITY_REQUIREMENTS[1]

  const monthlyRequests = Math.max(0, Number(workload.monthlyRequests) || 0)
  const avgInputTokens = Math.max(0, Number(workload.avgInputTokens) || 0)
  const avgOutputTokens = Math.max(0, Number(workload.avgOutputTokens) || 0)
  const repeatedInputPct = clamp(Number(workload.repeatedInputPct) || 0, 0, 100)
  const batchEligiblePct = clamp(Number(workload.batchEligiblePct) || 0, 0, 100)

  const monthlyInputTokens = monthlyRequests * avgInputTokens
  const monthlyOutputTokens = monthlyRequests * avgOutputTokens

  const baselineBreakdown = computeModelBaselineCost(
    currentModel,
    monthlyInputTokens,
    monthlyOutputTokens,
  )
  const baselineCost = baselineBreakdown.total

  // Candidate models within allowed quality tiers
  const allowedModels = MODEL_PRICING_CATALOG.filter((m) =>
    qualityObj.allowedTiers.includes(m.tier),
  )

  const scoredCandidates = allowedModels
    .map((candidate) => {
      const candidateBase = computeModelBaselineCost(
        candidate,
        monthlyInputTokens,
        monthlyOutputTokens,
      ).total
      return {
        model: candidate,
        estimatedMonthlyPrice: candidateBase,
      }
    })
    .sort((a, b) => a.estimatedMonthlyPrice - b.estimatedMonthlyPrice)

  // Pick recommended model: cheapest allowed candidate if cheaper than current model, else keep current
  const bestCandidate = scoredCandidates[0]
  const recommendedModel =
    bestCandidate && bestCandidate.estimatedMonthlyPrice < baselineCost * 0.98
      ? bestCandidate.model
      : currentModel

  const recommendedBaseBreakdown = computeModelBaselineCost(
    recommendedModel,
    monthlyInputTokens,
    monthlyOutputTokens,
  )

  // Step 1: Model Downgrade
  const costAfterDowngrade = Math.min(baselineCost, recommendedBaseBreakdown.total)
  const downgradeSavings = Math.max(0, baselineCost - costAfterDowngrade)

  // Step 2: Prompt Caching (applied strictly to recommendedModel input tokens)
  let cachingSavings = 0
  if (recommendedModel.cachedInputPer1M !== null && repeatedInputPct > 0) {
    const cacheableShare = clamp(repeatedInputPct / 100, 0, 0.95)
    const rateDelta = Math.max(0, recommendedModel.inputPer1M - recommendedModel.cachedInputPer1M)
    cachingSavings =
      (monthlyInputTokens / 1_000_000) * cacheableShare * CACHE_HIT_EFFICIENCY * rateDelta
    cachingSavings = Math.min(cachingSavings, recommendedBaseBreakdown.inputCost)
  }
  const costAfterCaching = Math.max(0, costAfterDowngrade - cachingSavings)

  // Step 3: Batch Processing (applied strictly to costAfterCaching)
  let batchSavings = 0
  if (recommendedModel.batchAvailable && batchEligiblePct > 0) {
    const batchShare = clamp(batchEligiblePct / 100, 0, 1)
    const discountRate = (recommendedModel.batchDiscountPct || 50) / 100
    batchSavings = costAfterCaching * batchShare * discountRate
  }
  const costAfterBatching = Math.max(0, costAfterCaching - batchSavings)

  // Step 4: Intelligent Routing (applied strictly to costAfterBatching if model isn't already economy)
  let routingSavings = 0
  if (recommendedModel.tier !== 'economy') {
    const tierScale = workload.qualityRequirement === 'frontier' ? 0.5 : 1
    const effectiveRoutingFactor = workloadTypeObj.routingFactor * tierScale
    routingSavings = costAfterBatching * effectiveRoutingFactor
  }
  const costAfterRouting = Math.max(0, costAfterBatching - routingSavings)

  // Step 5: Committed Capacity Discount (20% TokenWise commercial commitment on remaining spend)
  const committedSavings = costAfterRouting * COMMITTED_CAPACITY_DISCOUNT
  const costAfterCommitted = Math.max(0, costAfterRouting - committedSavings)

  const totalMonthlySavings = Math.max(0, baselineCost - costAfterRouting)
  const savingsPct = baselineCost > 0 ? (totalMonthlySavings / baselineCost) * 100 : 0

  // Top 3 model alternatives (prioritize alternatives distinct from current model first, or top 3 overall)
  const distinctAlternatives = scoredCandidates.filter((c) => c.model.id !== currentModel.id)
  const topThreePool =
    distinctAlternatives.length >= 3 ? distinctAlternatives.slice(0, 3) : scoredCandidates.slice(0, 3)

  const alternatives = topThreePool.map((item) => ({
    modelId: item.model.id,
    modelName: item.model.name,
    providerName: item.model.providerName,
    estimatedMonthlyPrice: item.estimatedMonthlyPrice,
    qualityTier: getTierBadgeLabel(item.model.tier),
    advantages: item.model.advantages,
    tradeOffs: item.model.tradeOffs,
    savingsVsCurrent: Math.max(0, baselineCost - item.estimatedMonthlyPrice),
  }))

  return {
    id: workload.id,
    name: workload.name || 'Untitled Workload',
    providerId: workload.provider,
    providerName: providerObj.name,
    currentModel,
    recommendedModel,
    workloadTypeLabel: workloadTypeObj.label,
    qualityLabel: qualityObj.label,
    monthlyRequests,
    monthlyInputTokens,
    monthlyOutputTokens,
    repeatedInputPct,
    batchEligiblePct,
    baselineCost,
    costAfterDowngrade,
    costAfterCaching,
    costAfterBatching,
    costAfterRouting,
    costAfterCommitted,
    downgradeSavings,
    cachingSavings,
    batchSavings,
    routingSavings,
    committedSavings,
    optimisedCost: costAfterRouting,
    monthlySavings: totalMonthlySavings,
    savingsPct,
    explanation: buildRecommendationSentence({
      currentModel,
      recommendedModel,
      downgradeSavings,
      cachingSavings,
      batchSavings,
      routingSavings,
    }),
    alternatives,
  }
}

export function analyzeWorkloads(workloads = []) {
  const analyzed = workloads.map(analyzeSingleWorkload)

  const totals = analyzed.reduce(
    (acc, w) => {
      acc.baselineCost += w.baselineCost
      acc.costAfterDowngrade += w.costAfterDowngrade
      acc.costAfterCaching += w.costAfterCaching
      acc.costAfterBatching += w.costAfterBatching
      acc.costAfterRouting += w.costAfterRouting
      acc.costAfterCommitted += w.costAfterCommitted
      acc.downgradeSavings += w.downgradeSavings
      acc.cachingSavings += w.cachingSavings
      acc.batchSavings += w.batchSavings
      acc.routingSavings += w.routingSavings
      acc.committedSavings += w.committedSavings
      acc.monthlyRequests += w.monthlyRequests
      acc.monthlyInputTokens += w.monthlyInputTokens
      acc.monthlyOutputTokens += w.monthlyOutputTokens
      return acc
    },
    {
      baselineCost: 0,
      costAfterDowngrade: 0,
      costAfterCaching: 0,
      costAfterBatching: 0,
      costAfterRouting: 0,
      costAfterCommitted: 0,
      downgradeSavings: 0,
      cachingSavings: 0,
      batchSavings: 0,
      routingSavings: 0,
      committedSavings: 0,
      monthlyRequests: 0,
      monthlyInputTokens: 0,
      monthlyOutputTokens: 0,
    },
  )

  const optimisedMonthlySpend = totals.costAfterRouting
  const monthlySavings = Math.max(0, totals.baselineCost - optimisedMonthlySpend)
  const annualSavings = monthlySavings * 12
  const savingsPct = totals.baselineCost > 0 ? (monthlySavings / totals.baselineCost) * 100 : 0

  const levers = [
    {
      key: 'downgrade',
      label: 'Model Downgrade',
      savings: totals.downgradeSavings,
      sharePct: monthlySavings > 0 ? (totals.downgradeSavings / monthlySavings) * 100 : 0,
      description: 'Right-sizing models to match quality constraints instead of defaulting to flagship tiers.',
    },
    {
      key: 'caching',
      label: 'Prompt Caching',
      savings: totals.cachingSavings,
      sharePct: monthlySavings > 0 ? (totals.cachingSavings / monthlySavings) * 100 : 0,
      description: 'Discounting repeated system prompts, schemas, and shared context prefixes.',
    },
    {
      key: 'batching',
      label: 'Batch Processing',
      savings: totals.batchSavings,
      sharePct: monthlySavings > 0 ? (totals.batchSavings / monthlySavings) * 100 : 0,
      description: 'Shifting 24-hour-tolerant asynchronous jobs to provider batch API endpoints.',
    },
    {
      key: 'routing',
      label: 'Intelligent Routing',
      savings: totals.routingSavings,
      sharePct: monthlySavings > 0 ? (totals.routingSavings / monthlySavings) * 100 : 0,
      description: 'Routing routine queries to compact models while reserving large models for hard turns.',
    },
  ]

  const sequentialSteps = [
    {
      step: 'Baseline Spend',
      cost: totals.baselineCost,
      stepSavings: 0,
      note: 'Unoptimised run rate using current providers, models, and synchronous rates.',
    },
    {
      step: 'After Model Downgrade',
      cost: totals.costAfterDowngrade,
      stepSavings: totals.downgradeSavings,
      note: 'Applied first across all monthly input and output tokens.',
    },
    {
      step: 'After Prompt Caching',
      cost: totals.costAfterCaching,
      stepSavings: totals.cachingSavings,
      note: 'Applied only to repeated input tokens on the selected model (85% assumed cache hit rate).',
    },
    {
      step: 'After Batch Processing',
      cost: totals.costAfterBatching,
      stepSavings: totals.batchSavings,
      note: 'Applied only to post-cache spend for the 24h-tolerant traffic slice.',
    },
    {
      step: 'After Intelligent Routing',
      cost: totals.costAfterRouting,
      stepSavings: totals.routingSavings,
      note: 'Applied to remaining post-batch spend when routing routine requests to smaller models.',
    },
    {
      step: 'After Committed Capacity (20%)',
      cost: totals.costAfterCommitted,
      stepSavings: totals.committedSavings,
      note: 'Optional TokenWise committed-throughput discount applied to the post-routing spend.',
    },
  ]

  let recommendationTier = 'intermediate'
  if (monthlySavings > 1000) {
    recommendationTier = 'enterprise'
  } else if (monthlySavings < 50 || savingsPct < 8) {
    recommendationTier = 'efficient'
  }

  return {
    generatedAt: new Date().toISOString(),
    workloadCount: analyzed.length,
    workloads: analyzed,
    summary: {
      currentMonthlySpend: totals.baselineCost,
      optimisedMonthlySpend,
      monthlySavings,
      annualSavings,
      savingsPct,
      totalMonthlyRequests: totals.monthlyRequests,
      totalMonthlyInputTokens: totals.monthlyInputTokens,
      totalMonthlyOutputTokens: totals.monthlyOutputTokens,
      costAfterCommitted: totals.costAfterCommitted,
      committedAdditionalSavings: totals.committedSavings,
    },
    levers,
    sequentialSteps,
    recommendationTier,
  }
}
