# TokenWise — Pricing Sources

## 1. Pricing Methodology

TokenWise uses a local reference pricing catalog to estimate monthly LLM API costs.

All token prices are expressed in **USD per 1 million tokens**. The catalog stores separate input, output, and cached-input rates where applicable.

**Important:** The current catalog contains sample reference prices for prototype modelling. These figures have not been verified against live provider invoices or confirmed as current production rates.

- Pricing catalog: `Backend/src/data/pricingCatalog.js`
- Sample pricing flag: `IS_SAMPLE_PRICING = true`
- Reference date recorded in catalog: `2026-12-01`
- Currency: USD
- Pricing unit: USD per 1 million tokens

The reference date is catalog metadata, not a claim that every listed rate was independently verified on that date.

## 2. Provider Pricing Sources

The catalog references the following provider pricing pages:

| Provider | Official pricing source |
|---|---|
| OpenAI | https://openai.com/api/pricing/ |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/pricing |
| Mistral | https://mistral.ai/technology/#pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://groq.com/pricing/ |
| Together AI | https://www.together.ai/pricing |

These URLs are reference sources for checking provider rates. The presence of a source URL does not mean the sample values below are verified quotations from that page.

## 3. Model Pricing Catalog

All values below reproduce the current prototype catalog.

| Provider | Model | Input ($/1M) | Output ($/1M) | Cached input ($/1M) |
|---|---|---:|---:|---:|
| OpenAI | GPT-4o | 2.50 | 10.00 | 1.25 |
| OpenAI | GPT-4.1 | 2.00 | 8.00 | 0.50 |
| OpenAI | GPT-4o mini | 0.15 | 0.60 | 0.075 |
| OpenAI | o3-mini | 1.10 | 4.40 | 0.55 |
| Anthropic | Claude 3.7 Sonnet | 3.00 | 15.00 | 0.30 |
| Anthropic | Claude 3.5 Sonnet | 3.00 | 15.00 | 0.30 |
| Anthropic | Claude 3.5 Haiku | 0.80 | 4.00 | 0.08 |
| Google Gemini | Gemini 2.5 Pro | 1.25 | 10.00 | 0.31 |
| Google Gemini | Gemini 2.5 Flash | 0.15 | 0.60 | 0.0375 |
| Google Gemini | Gemini 2.0 Flash-Lite | 0.075 | 0.30 | Not available |
| Mistral | Mistral Large 2 | 2.00 | 6.00 | Not available |
| Mistral | Mistral Small 3 | 0.10 | 0.30 | Not available |
| Mistral | Codestral | 0.30 | 0.90 | Not available |
| DeepSeek | DeepSeek-V3 | 0.27 | 1.10 | 0.07 |
| DeepSeek | DeepSeek-R1 | 0.55 | 2.19 | 0.14 |
| Groq | Llama 3.3 70B | 0.59 | 0.79 | Not available |
| Groq | Llama 3.1 8B Instant | 0.05 | 0.08 | Not available |
| Together AI | Llama 3.3 70B Turbo | 0.88 | 0.88 | Not available |
| Together AI | Qwen 2.5 72B Instruct | 1.20 | 1.20 | Not available |

## 4. Batch Pricing Assumptions

The prototype uses the following batch discount assumptions:

| Provider / model group | Assumed discount |
|---|---:|
| OpenAI models | 50% |
| Anthropic models | 50% |
| Google Gemini models | 50% |
| Mistral models | 50% |
| DeepSeek models | 0% |
| Groq-hosted models | 25% |
| Together AI models | 50% |

Batch availability is also represented separately in the catalog.

These discounts are prototype assumptions and must not be treated as confirmed provider batch rates.

## 5. Prompt Caching Assumptions

The engine uses the `cachedInputPer1M` field when a model has a cached-input price.

Models without a cached-input price are excluded from the prompt-caching savings calculation.

The engine also assumes an 85% cache-hit efficiency when estimating savings from repeated input. This is a modelling assumption, not a guaranteed cache-hit rate.

## 6. Pricing Update and Verification Policy

Before using TokenWise for production financial decisions:

1. Visit the official provider pricing page.
2. Verify the exact model identifier and availability.
3. Verify standard input and output prices.
4. Verify cached-input prices and caching eligibility.
5. Verify batch API availability and actual discount rules.
6. Record the date on which each rate was checked.
7. Update the corresponding model entry in `pricingCatalog.js`.
8. Re-run the backend cost-engine tests.

Provider prices, model availability, caching rules, and batch discounts can change independently.

## 7. Known Limitations

- Current rates are sample reference values, not verified live pricing.
- Pricing does not currently account for taxes, currency conversion, infrastructure charges, or provider-specific negotiated contracts.
- Actual cache-hit rates may differ from the assumed 85%.
- Batch discounts may have eligibility restrictions and different processing terms.
- Model availability and pricing can vary by region and provider account.

**Financial disclaimer:** TokenWise is a prototype estimation tool. Its output should be treated as indicative modelling, not a guaranteed cost quotation or financial commitment.