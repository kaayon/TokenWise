
import assert from 'node:assert/strict'
import test from 'node:test'
import { SAMPLE_REPORTS } from '../src/data/sampleReports.js'
import { analyzeWorkloads } from '../src/services/costAnalysisEngine.js'

test('sequential levers sum exactly to monthly savings without double-counting', () => {
  const result = analyzeWorkloads(SAMPLE_REPORTS[0].workloads)

  const sumLevers = result.levers.reduce((sum, lever) => sum + lever.savings, 0)

  assert.ok(Math.abs(result.summary.monthlySavings - sumLevers) < 1e-6)
  assert.ok(result.summary.currentMonthlySpend > result.summary.optimisedMonthlySpend)
  assert.equal(result.sequentialSteps.length, 6)
  assert.equal(result.recommendationTier, 'enterprise')
})

test('already lean economy workload maps to efficient tier', () => {
  const result = analyzeWorkloads(SAMPLE_REPORTS[2].workloads)

  assert.equal(result.recommendationTier, 'efficient')
  assert.ok(result.summary.monthlySavings < 50)
})

test('zero batch eligibility produces zero batch savings', () => {
  const result = analyzeWorkloads([
    {
      id: 'batch-zero',
      name: 'Synchronous Chat',
      provider: 'openai',
      modelId: 'gpt-4o',
      monthlyRequests: 500000,
      avgInputTokens: 3000,
      avgOutputTokens: 500,
      workloadType: 'chat',
      qualityRequirement: 'good-enough',
      repeatedInputPct: 0,
      batchEligiblePct: 0,
    },
  ])

  assert.equal(result.workloads[0].batchSavings, 0)
})

test('zero repeated input produces zero caching savings', () => {
  const result = analyzeWorkloads([
    {
      id: 'cache-zero',
      name: 'No Repeated Context',
      provider: 'openai',
      modelId: 'gpt-4o',
      monthlyRequests: 500000,
      avgInputTokens: 3000,
      avgOutputTokens: 500,
      workloadType: 'chat',
      qualityRequirement: 'good-enough',
      repeatedInputPct: 0,
      batchEligiblePct: 0,
    },
  ])

  assert.equal(result.workloads[0].cachingSavings, 0)
})


test('multiple workloads aggregate costs and savings correctly', () => {
  const first = SAMPLE_REPORTS[0].workloads[0]

  const workloads = [
    first,
    {
      ...first,
      id: `${first.id}-second`,
      name: `${first.name} second`,
    },
  ]

  const result = analyzeWorkloads(workloads)

  const expectedBaseline = result.workloads.reduce(
    (sum, workload) => sum + workload.baselineCost,
    0,
  )

  const expectedOptimised = result.workloads.reduce(
    (sum, workload) => sum + workload.optimisedCost,
    0,
  )

  const expectedSavings = result.workloads.reduce(
    (sum, workload) => sum + workload.monthlySavings,
    0,
  )

  assert.equal(result.workloadCount, 2)
  assert.equal(result.summary.currentMonthlySpend, expectedBaseline)
  assert.equal(result.summary.optimisedMonthlySpend, expectedOptimised)

  assert.ok(
    Math.abs(result.summary.monthlySavings - expectedSavings) < 1e-6,
  )
})



test('committed capacity savings are reported separately', () => {
  const result = analyzeWorkloads(SAMPLE_REPORTS[0].workloads)

  assert.ok(result.summary.committedAdditionalSavings > 0)

  assert.ok(
    result.summary.costAfterCommitted < result.summary.optimisedMonthlySpend,
  )

  assert.ok(
    Math.abs(
      result.summary.committedAdditionalSavings -
      (result.summary.optimisedMonthlySpend - result.summary.costAfterCommitted),
    ) < 1e-6,
  )

  assert.ok(
    Math.abs(
      result.summary.monthlySavings -
      (result.summary.currentMonthlySpend - result.summary.optimisedMonthlySpend),
    ) < 1e-6,
  )
})
