export const DEFAULT_WORKLOADS = [
  {
    id: 'wl-support-rag',
    name: 'Customer Support RAG Assistant',
    provider: 'openai',
    modelId: 'gpt-4o',
    monthlyRequests: 1800000,
    avgInputTokens: 2400,
    avgOutputTokens: 320,
    workloadType: 'rag',
    qualityRequirement: 'good-enough',
    repeatedInputPct: 65,
    batchEligiblePct: 10,
  },
  {
    id: 'wl-doc-classify',
    name: 'Inbound Ticket & Invoice Classifier',
    provider: 'anthropic',
    modelId: 'claude-3-5-sonnet',
    monthlyRequests: 3200000,
    avgInputTokens: 950,
    avgOutputTokens: 85,
    workloadType: 'classification',
    qualityRequirement: 'cheapest',
    repeatedInputPct: 45,
    batchEligiblePct: 70,
  },
  {
    id: 'wl-code-review',
    name: 'Automated PR Review Agent',
    provider: 'anthropic',
    modelId: 'claude-3-7-sonnet',
    monthlyRequests: 240000,
    avgInputTokens: 4200,
    avgOutputTokens: 650,
    workloadType: 'code-generation',
    qualityRequirement: 'frontier',
    repeatedInputPct: 55,
    batchEligiblePct: 35,
  },
]

export const EMPTY_WORKLOAD_TEMPLATE = {
  name: '',
  provider: 'openai',
  modelId: 'gpt-4o',
  monthlyRequests: 250000,
  avgInputTokens: 1200,
  avgOutputTokens: 250,
  workloadType: 'chat',
  qualityRequirement: 'good-enough',
  repeatedInputPct: 40,
  batchEligiblePct: 15,
}

export const PLAIN_ENGLISH_EXAMPLES = [
  {
    id: 'ex-support',
    label: 'High-volume support RAG',
    text: 'We run a B2B customer support assistant on GPT-4o handling around 2.4M requests per month. Each request sends a 1,800-token system prompt and policy context (mostly repeated across requests) plus 400 tokens of user query, and returns about 300 output tokens. Latency matters so almost nothing can wait 24 hours, and good-enough quality is fine if accuracy holds.',
  },
  {
    id: 'ex-nightly-etl',
    label: 'Nightly document extraction',
    text: 'Every night we classify and extract JSON metadata from 900,000 compliance PDFs per month using Claude 3.5 Sonnet. Inputs average 3,000 tokens with a fixed 600-token schema instruction, outputs are roughly 150 tokens. Up to 90% of jobs run asynchronously overnight and we just want the cheapest model that reliably outputs valid JSON.',
  },
  {
    id: 'ex-copilot',
    label: 'Engineering code copilot',
    text: 'Our internal IDE code generation and PR review assistant processes 350k requests a month on Claude 3.7 Sonnet with ~4,500 input tokens and ~700 output tokens. Repository conventions are repeated in ~60% of the prompt. Quality must stay frontier-grade, though ~25% of batch test-generation runs can wait overnight.',
  },
]
