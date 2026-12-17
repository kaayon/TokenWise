export const PROVIDERS = [
  {
    id: 'openai',
    name: 'OpenAI',
    shortName: 'OpenAI',
    supportsCaching: true,
    supportsBatch: true,
    pricingUrl: 'https://openai.com/api/pricing/',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    shortName: 'Anthropic',
    supportsCaching: true,
    supportsBatch: true,
    pricingUrl: 'https://www.anthropic.com/pricing',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    shortName: 'Gemini',
    supportsCaching: true,
    supportsBatch: true,
    pricingUrl: 'https://ai.google.dev/pricing',
  },
  {
    id: 'mistral',
    name: 'Mistral',
    shortName: 'Mistral',
    supportsCaching: false,
    supportsBatch: true,
    pricingUrl: 'https://mistral.ai/technology/#pricing',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    shortName: 'DeepSeek',
    supportsCaching: true,
    supportsBatch: false,
    pricingUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
  },
  {
    id: 'open-weight',
    name: 'Hosted Open-Weight (Groq / Together AI)',
    shortName: 'Groq / Together',
    supportsCaching: false,
    supportsBatch: true,
    pricingUrl: 'https://groq.com/pricing/',
  },
]

export const WORKLOAD_TYPES = [
  { id: 'chat', label: 'Chat', routingFactor: 0.14 },
  { id: 'classification', label: 'Classification / Extraction', routingFactor: 0.18 },
  { id: 'summarisation', label: 'Summarisation', routingFactor: 0.12 },
  { id: 'code-generation', label: 'Code Generation', routingFactor: 0.15 },
  { id: 'rag', label: 'RAG / Q&A', routingFactor: 0.16 },
  { id: 'agentic', label: 'Agentic / Multi-step', routingFactor: 0.19 },
]

export const QUALITY_REQUIREMENTS = [
  {
    id: 'frontier',
    label: 'Must Stay Frontier',
    allowedTiers: ['frontier'],
  },
  {
    id: 'good-enough',
    label: 'Good Enough Is Fine',
    allowedTiers: ['frontier', 'mid-tier'],
  },
  {
    id: 'cheapest',
    label: 'Cheapest That Works',
    allowedTiers: ['frontier', 'mid-tier', 'economy'],
  },
]

export const COMMITTED_CAPACITY_DISCOUNT = 0.20
