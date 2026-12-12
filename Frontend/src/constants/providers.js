export const PROVIDERS = [
  {
    id: 'openai',
    name: 'OpenAI',
    shortName: 'OpenAI',
    description: 'GPT-4o, GPT-4.1, o3-mini, and GPT-4o-mini families',
    supportsCaching: true,
    supportsBatch: true,
    pricingUrl: 'https://openai.com/api/pricing/',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    shortName: 'Anthropic',
    description: 'Claude 3.7 Sonnet, Claude 3.5 Sonnet, and Claude 3.5 Haiku',
    supportsCaching: true,
    supportsBatch: true,
    pricingUrl: 'https://www.anthropic.com/pricing',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    shortName: 'Gemini',
    description: 'Gemini 2.5 Pro, Gemini 2.5 Flash, and Gemini 2.0 Flash-Lite',
    supportsCaching: true,
    supportsBatch: true,
    pricingUrl: 'https://ai.google.dev/pricing',
  },
  {
    id: 'mistral',
    name: 'Mistral',
    shortName: 'Mistral',
    description: 'Mistral Large, Mistral Small, and Codestral',
    supportsCaching: false,
    supportsBatch: true,
    pricingUrl: 'https://mistral.ai/technology/#pricing',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    shortName: 'DeepSeek',
    description: 'DeepSeek-V3 and DeepSeek-R1 reasoning models',
    supportsCaching: true,
    supportsBatch: false,
    pricingUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
  },
  {
    id: 'open-weight',
    name: 'Hosted Open-Weight (Groq / Together AI)',
    shortName: 'Groq / Together',
    description: 'Llama 3.3 70B, Llama 3.1 8B, and Qwen 2.5 hosted inference',
    supportsCaching: false,
    supportsBatch: true,
    pricingUrl: 'https://groq.com/pricing/',
  },
]

export const PRICING_CATALOG_PROVIDERS = [
  { id: 'openai', name: 'OpenAI', pricingUrl: 'https://openai.com/api/pricing/' },
  { id: 'anthropic', name: 'Anthropic', pricingUrl: 'https://www.anthropic.com/pricing' },
  { id: 'gemini', name: 'Google Gemini', pricingUrl: 'https://ai.google.dev/pricing' },
  { id: 'mistral', name: 'Mistral', pricingUrl: 'https://mistral.ai/technology/#pricing' },
  { id: 'deepseek', name: 'DeepSeek', pricingUrl: 'https://api-docs.deepseek.com/quick_start/pricing' },
  { id: 'groq', name: 'Groq', pricingUrl: 'https://groq.com/pricing/' },
  { id: 'together', name: 'Together AI', pricingUrl: 'https://www.together.ai/pricing' },
]

export const WORKLOAD_TYPES = [
  {
    id: 'chat',
    label: 'Chat',
    description: 'Conversational assistants, customer support, and multi-turn dialogue',
    routingEligible: true,
    routingFactor: 0.14,
  },
  {
    id: 'classification',
    label: 'Classification / Extraction',
    description: 'Structured JSON extraction, tagging, moderation, and routing',
    routingEligible: true,
    routingFactor: 0.18,
  },
  {
    id: 'summarisation',
    label: 'Summarisation',
    description: 'Document digests, meeting notes, and transcript condensation',
    routingEligible: true,
    routingFactor: 0.12,
  },
  {
    id: 'code-generation',
    label: 'Code Generation',
    description: 'IDE copilots, PR review, test synthesis, and refactoring',
    routingEligible: true,
    routingFactor: 0.15,
  },
  {
    id: 'rag',
    label: 'RAG / Q&A',
    description: 'Retrieval-augmented answers grounded in internal knowledge bases',
    routingEligible: true,
    routingFactor: 0.16,
  },
  {
    id: 'agentic',
    label: 'Agentic / Multi-step',
    description: 'Tool-calling loops, planning workflows, and autonomous verification',
    routingEligible: true,
    routingFactor: 0.19,
  },
]

export const QUALITY_REQUIREMENTS = [
  {
    id: 'frontier',
    label: 'Must Stay Frontier',
    shortLabel: 'Frontier',
    description: 'Requires flagship reasoning or coding accuracy; prefer peer frontier or strong mid-tier only if equivalent.',
    allowedTiers: ['frontier'],
  },
  {
    id: 'good-enough',
    label: 'Good Enough Is Fine',
    shortLabel: 'Balanced',
    description: 'Balanced cost-to-quality ratio; open to mid-tier models for well-scoped tasks.',
    allowedTiers: ['frontier', 'mid-tier'],
  },
  {
    id: 'cheapest',
    label: 'Cheapest That Works',
    shortLabel: 'Economy',
    description: 'Prioritise lowest unit cost per token using fast compact or open-weight models.',
    allowedTiers: ['frontier', 'mid-tier', 'economy'],
  },
]

export const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($)', rateFromUsd: 1 },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', rateFromUsd: 0.92 },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', rateFromUsd: 0.79 },
]

export const SPEND_RANGES = [
  'Under $1,000 / mo',
  '$1,000 – $5,000 / mo',
  '$5,000 – $25,000 / mo',
  '$25,000 – $100,000 / mo',
  '$100,000+ / mo',
]

export const COMMITTED_CAPACITY_DISCOUNT = 0.20
