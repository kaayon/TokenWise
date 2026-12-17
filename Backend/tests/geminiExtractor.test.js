
import assert from 'node:assert/strict'
import test from 'node:test'
import {
    extractedWorkloadSchema,
    normalizeGeminiResponse,
} from '../src/services/geminiExtractor.js'

test('valid Gemini workload output passes Zod validation', () => {
    const raw = {
        name: 'Invoice Processing',
        provider: 'anthropic',
        modelId: 'claude-3-5-haiku',
        monthlyRequests: 800000,
        avgInputTokens: 2500,
        avgOutputTokens: 200,
        workloadType: 'classification',
        qualityRequirement: 'cheapest',
        repeatedInputPct: 20,
        batchEligiblePct: 90,
    }

    const normalized = normalizeGeminiResponse(raw)
    const result = extractedWorkloadSchema.safeParse(normalized)

    assert.equal(result.success, true)

    if (result.success) {
        assert.equal(result.data.monthlyRequests, 800000)
        assert.equal(result.data.batchEligiblePct, 90)
    }
})

test('invalid Gemini percentages are rejected by Zod validation', () => {
    const raw = {
        name: 'Invoice Processing',
        provider: 'anthropic',
        modelId: 'claude-3-5-haiku',
        monthlyRequests: 800000,
        avgInputTokens: 2500,
        avgOutputTokens: 200,
        workloadType: 'classification',
        qualityRequirement: 'cheapest',
        repeatedInputPct: 20,
        batchEligiblePct: 150,
    }

    const normalized = normalizeGeminiResponse(raw)
    const result = extractedWorkloadSchema.safeParse(normalized)

    assert.equal(result.success, false)
})
