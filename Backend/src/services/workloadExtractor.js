/**
 * Server-side heuristic extraction prototype.
 * Replace with an actual LLM structured-output call when provider keys are configured.
 */

function extractNumberWithMultiplier(text, regexList, fallback) {
  for (const regex of regexList) {
    const match = text.match(regex)
    if (match && match[1]) {
      const rawNum = parseFloat(match[1].replace(/,/g, ''))
      const unit = (match[2] || '').toLowerCase()
      if (!Number.isNaN(rawNum)) {
        if (unit === 'm' || unit === 'million') return Math.round(rawNum * 1_000_000)
        if (unit === 'k' || unit === 'thousand') return Math.round(rawNum * 1_000)
        return Math.round(rawNum)
      }
    }
  }
  return fallback
}

export function extractWorkloadFromDescription(description) {
  const trimmed = (description || '').trim()
  if (trimmed.length < 24) {
    const err = new Error(
      'Please provide at least a short sentence (24+ characters) describing your model, volume, or use case.',
    )
    err.statusCode = 400
    throw err
  }

  const lower = trimmed.toLowerCase()

  let provider = 'openai'
  let modelId = 'gpt-4o'
  let providerConfidence = 'defaulted'

  if (lower.includes('claude') || lower.includes('anthropic')) {
    provider = 'anthropic'
    providerConfidence = 'matched'
    if (lower.includes('haiku')) modelId = 'claude-3-5-haiku'
    else if (lower.includes('3.7') || lower.includes('3-7')) modelId = 'claude-3-7-sonnet'
    else modelId = 'claude-3-5-sonnet'
  } else if (lower.includes('gemini') || lower.includes('google')) {
    provider = 'gemini'
    providerConfidence = 'matched'
    if (lower.includes('lite')) modelId = 'gemini-2-0-flash-lite'
    else if (lower.includes('flash')) modelId = 'gemini-2-5-flash'
    else modelId = 'gemini-2-5-pro'
  } else if (lower.includes('mistral') || lower.includes('codestral')) {
    provider = 'mistral'
    providerConfidence = 'matched'
    if (lower.includes('codestral')) modelId = 'codestral'
    else if (lower.includes('small')) modelId = 'mistral-small'
    else modelId = 'mistral-large'
  } else if (lower.includes('deepseek')) {
    provider = 'deepseek'
    providerConfidence = 'matched'
    modelId = lower.includes('r1') ? 'deepseek-r1' : 'deepseek-v3'
  } else if (
    lower.includes('llama') ||
    lower.includes('groq') ||
    lower.includes('together') ||
    lower.includes('qwen')
  ) {
    provider = 'open-weight'
    providerConfidence = 'matched'
    if (lower.includes('8b')) modelId = 'llama-3-1-8b-groq'
    else if (lower.includes('qwen')) modelId = 'qwen-2-5-72b-together'
    else if (lower.includes('together')) modelId = 'llama-3-3-70b-together'
    else modelId = 'llama-3-3-70b-groq'
  } else if (lower.includes('gpt') || lower.includes('openai') || lower.includes('o3')) {
    provider = 'openai'
    providerConfidence = 'matched'
    if (lower.includes('mini') && lower.includes('o3')) modelId = 'o3-mini'
    else if (lower.includes('mini')) modelId = 'gpt-4o-mini'
    else if (lower.includes('4.1')) modelId = 'gpt-4.1'
    else modelId = 'gpt-4o'
  }

  const monthlyRequests = extractNumberWithMultiplier(
    lower,
    [
      /([\d.,]+)\s*(m|million|k|thousand)?\s*(?:requests|req|calls|jobs|pdfs|queries|messages|tickets)/i,
      /([\d.,]+)\s*(m|million|k|thousand)?\s*(?:per month|\/mo|a month|monthly)/i,
    ],
    500_000,
  )

  const avgInputTokens = extractNumberWithMultiplier(
    lower,
    [
      /([\d.,]+)\s*(k)?\s*(?:input\s*tokens|prompt\s*tokens|tokens\s*input|system\s*prompt)/i,
      /inputs?\s*(?:average|avg|around|about|~)?\s*([\d.,]+)\s*(k)?\s*tokens/i,
    ],
    1800,
  )

  const avgOutputTokens = extractNumberWithMultiplier(
    lower,
    [
      /([\d.,]+)\s*(k)?\s*(?:output\s*tokens|completion\s*tokens|tokens\s*out)/i,
      /(?:returns?|outputs?)\s*(?:about|around|roughly|~)?\s*([\d.,]+)\s*(k)?\s*(?:output\s*)?tokens/i,
    ],
    300,
  )

  let workloadType = 'chat'
  if (
    lower.includes('classif') ||
    lower.includes('extract') ||
    lower.includes('json') ||
    lower.includes('tag')
  ) {
    workloadType = 'classification'
  } else if (lower.includes('summar') || lower.includes('digest') || lower.includes('transcript')) {
    workloadType = 'summarisation'
  } else if (
    lower.includes('code') ||
    lower.includes('ide') ||
    lower.includes('pr ') ||
    lower.includes('copilot') ||
    lower.includes('refactor')
  ) {
    workloadType = 'code-generation'
  } else if (lower.includes('rag') || lower.includes('knowledge') || lower.includes('q&a')) {
    workloadType = 'rag'
  } else if (lower.includes('agent') || lower.includes('multi-step') || lower.includes('tool')) {
    workloadType = 'agentic'
  }

  let qualityRequirement = 'good-enough'
  if (lower.includes('frontier') || lower.includes('highest') || lower.includes('flagship')) {
    qualityRequirement = 'frontier'
  } else if (
    lower.includes('cheapest') ||
    lower.includes('lowest cost') ||
    lower.includes('budget')
  ) {
    qualityRequirement = 'cheapest'
  }

  let repeatedInputPct = 40
  const repeatMatch = lower.match(/(\d{1,3})\s*%[^.\n]{0,30}(?:repeat|cached|fixed|system)/i)
  if (repeatMatch) {
    repeatedInputPct = Math.min(100, Math.max(0, parseInt(repeatMatch[1], 10)))
  } else if (lower.includes('mostly repeated') || lower.includes('fixed system')) {
    repeatedInputPct = 65
  }

  let batchEligiblePct = 15
  const batchMatch = lower.match(/(\d{1,3})\s*%[^.\n]{0,35}(?:batch|overnight|async|wait|24)/i)
  if (batchMatch) {
    batchEligiblePct = Math.min(100, Math.max(0, parseInt(batchMatch[1], 10)))
  } else if (
    lower.includes('nothing can wait') ||
    lower.includes('real-time') ||
    lower.includes('realtime')
  ) {
    batchEligiblePct = 0
  } else if (lower.includes('overnight') || lower.includes('nightly')) {
    batchEligiblePct = 80
  }

  const firstWords = trimmed.split(/\s+/).slice(0, 6).join(' ').replace(/[^\w\s-]/g, '')
  const suggestedName =
    workloadType === 'rag'
      ? 'Support / Knowledge RAG Workload'
      : workloadType === 'classification'
        ? 'Structured Extraction & Classification'
        : workloadType === 'code-generation'
          ? 'Engineering Code Assistant'
          : firstWords.length > 5
            ? `${firstWords}...`
            : 'Extracted AI Workload'

  return {
    isPrototypeExtraction: true,
    providerConfidence,
    fields: {
      name: { value: suggestedName, status: 'inferred' },
      provider: { value: provider, status: 'inferred' },
      modelId: { value: modelId, status: 'inferred' },
      monthlyRequests: { value: monthlyRequests, status: 'inferred' },
      avgInputTokens: { value: avgInputTokens, status: 'inferred' },
      avgOutputTokens: { value: avgOutputTokens, status: 'inferred' },
      workloadType: { value: workloadType, status: 'inferred' },
      qualityRequirement: { value: qualityRequirement, status: 'inferred' },
      repeatedInputPct: { value: repeatedInputPct, status: 'inferred' },
      batchEligiblePct: { value: batchEligiblePct, status: 'inferred' },
    },
  }
}
