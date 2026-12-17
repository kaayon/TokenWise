import { ApiError, apiRequest } from './apiClient'

function localFallbackExtract(description) {
  const trimmed = (description || '').trim()
  if (trimmed.length < 24) {
    throw new Error(
      'Please provide at least a short sentence (24+ characters) describing your model, volume, or use case.',
    )
  }
  const lower = trimmed.toLowerCase()
  const provider = lower.includes('claude')
    ? 'anthropic'
    : lower.includes('gemini')
      ? 'gemini'
      : lower.includes('mistral')
        ? 'mistral'
        : lower.includes('deepseek')
          ? 'deepseek'
          : lower.includes('llama') || lower.includes('groq')
            ? 'open-weight'
            : 'openai'

  const modelId =
    provider === 'anthropic'
      ? 'claude-3-5-sonnet'
      : provider === 'gemini'
        ? 'gemini-2-5-flash'
        : provider === 'mistral'
          ? 'mistral-large'
          : provider === 'deepseek'
            ? 'deepseek-v3'
            : provider === 'open-weight'
              ? 'llama-3-3-70b-groq'
              : 'gpt-4o'

  return {
    isPrototypeExtraction: true,
    source: 'local-fallback',
    fields: {
      name: { value: 'Extracted AI Workload', status: 'inferred' },
      provider: { value: provider, status: 'inferred' },
      modelId: { value: modelId, status: 'inferred' },
      monthlyRequests: { value: 500000, status: 'inferred' },
      avgInputTokens: { value: 1800, status: 'inferred' },
      avgOutputTokens: { value: 300, status: 'inferred' },
      workloadType: { value: lower.includes('classif') ? 'classification' : 'rag', status: 'inferred' },
      qualityRequirement: { value: 'good-enough', status: 'inferred' },
      repeatedInputPct: { value: 45, status: 'inferred' },
      batchEligiblePct: { value: lower.includes('overnight') ? 80 : 15, status: 'inferred' },
    },
  }
}

export async function extractWorkloadFromDescription(description) {
  const trimmed = (description || '').trim()
  if (trimmed.length < 24) {
    throw new Error(
      'Please provide at least a short sentence (24+ characters) describing your model, volume, or use case.',
    )
  }

  try {
    return await apiRequest('/api/v1/workloads/extract', {
      method: 'POST',
      body: JSON.stringify({ description: trimmed }),
      timeoutMs: 30000,
    })
  } catch (err) {
    if (err instanceof ApiError && err.status >= 400 && err.status < 500) {
      throw err
    }
    return localFallbackExtract(trimmed)
  }
}
