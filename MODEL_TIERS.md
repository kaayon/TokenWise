# TokenWise — Model Quality Tiers

## 1. Purpose

TokenWise groups models into three internal quality tiers to help estimate whether a workload can move to a less expensive model without unnecessarily sacrificing capability.

These tiers are **product-level classifications**, not official provider rankings or independently verified benchmark scores.

The classifications are based on the model metadata maintained in:

`Backend/src/data/pricingCatalog.js`

The catalog includes quality scores, model categories, advantages, trade-offs, context windows, and availability information.

## 2. Quality Tier Definitions

| Tier | Meaning | Typical use |
|---|---|---|
| Frontier | Models intended for demanding reasoning, complex generation, and high-quality responses. | Complex coding, agentic workflows, difficult RAG tasks. |
| Mid-tier | Models offering a balance between capability, speed, and cost. | General chat, summarisation, standard RAG, structured extraction. |
| Economy | Lower-cost models intended for simpler, high-volume tasks. | Classification, tagging, routing, and straightforward extraction. |

The quality scores in the catalog are internal comparative estimates. They are not official benchmark scores and should not be interpreted as guaranteed task accuracy.

## 3. Model Placements

### Frontier Tier

| Model | Provider | Internal quality score | Placement rationale |
|---|---|---:|---|
| GPT-4o | OpenAI | 94 | Strong multimodal reasoning and structured output capabilities. |
| GPT-4.1 | OpenAI | 95 | Long-context instruction following and coding capability. |
| Claude 3.7 Sonnet | Anthropic | 96 | Intended for demanding reasoning, coding, and agentic tasks. |
| Claude 3.5 Sonnet | Anthropic | 94 | General-purpose flagship capability for analysis and technical generation. |
| Gemini 2.5 Pro | Google | 95 | Long-context reasoning and complex task support. |
| Mistral Large 2 | Mistral | 90 | Enterprise-oriented generation and multilingual capability. |
| DeepSeek-R1 | DeepSeek | 92 | Reasoning-specialist positioning. |

### Mid-tier

| Model | Provider | Internal quality score | Placement rationale |
|---|---|---:|---|
| o3-mini | OpenAI | 89 | Reasoning-oriented model for STEM, SQL, and code verification. |
| Claude 3.5 Haiku | Anthropic | 84 | Compact model for faster, less demanding workloads. |
| Gemini 2.5 Flash | Google | 87 | Balanced quality and cost for chat, summarisation, and RAG. |
| Codestral | Mistral | 86 | Specialised coding capability. |
| DeepSeek-V3 | DeepSeek | 89 | General-purpose capability with competitive unit economics. |
| Llama 3.3 70B | Groq | 86 | Hosted open-weight model with fast inference. |
| Llama 3.3 70B Turbo | Together AI | 86 | Hosted open-weight general-purpose model. |
| Qwen 2.5 72B Instruct | Together AI | 87 | Structured output and multilingual capability. |

### Economy Tier

| Model | Provider | Internal quality score | Placement rationale |
|---|---|---:|---|
| GPT-4o mini | OpenAI | 81 | Compact model for routine tasks at lower cost. |
| Gemini 2.0 Flash-Lite | Google | 78 | Low-cost option for classification and tagging. |
| Mistral Small 3 | Mistral | 80 | Compact model for structured extraction and routing. |
| Llama 3.1 8B Instant | Groq | 74 | Low-cost, high-throughput option for simple tasks. |

## 4. Task-Type Guidance

The following table describes the intended model-selection guidance for common workload types.

These are product-design recommendations based on the model descriptions and capabilities recorded in the catalog. They are not the result of a completed benchmark evaluation.

| Workload type | Suggested starting tier | Reasoning |
|---|---|---|
| Chat | Mid-tier | Most routine support and conversational workloads do not necessarily require flagship models. |
| Classification / Extraction | Economy | Structured, repeatable tasks can often use smaller models, subject to accuracy checks. |
| Summarisation | Mid-tier | A balanced model is often sufficient for routine summarisation; long or complex documents may need stronger models. |
| Code Generation | Frontier or Mid-tier | Complex code generation benefits from stronger instruction following; simpler completion tasks may use specialist or compact models. |
| RAG / Q&A | Mid-tier | Standard retrieval-grounded answers can often use balanced models; complex synthesis may need frontier capability. |
| Agentic / Multi-step | Frontier | Tool use, planning, and multi-step execution can require stronger reasoning and reliability. |

## 5. Recommendation Rules

TokenWise uses the selected quality requirement to constrain model recommendations.

The available requirements are:

- **Frontier:** Prioritise the frontier quality tier.
- **Good enough:** Allow a balanced mid-tier option.
- **Cheapest works:** Consider economy options for workloads where lower-cost capability is acceptable.

The cost engine compares eligible candidates using the pricing catalog and calculates the cost of the selected recommendation.

The model's catalog tier, quality score, pricing, caching availability, and batch availability contribute to the recommendation and savings calculations.

A cheaper model is not automatically a better choice. Users should validate output quality against representative production inputs before switching models.

## 6. Why These Placements Are Judgement Calls

Model capability is not a single universal measurement.

A model that performs well in classification may not perform equally well in coding, long-context reasoning, or agentic workflows.

TokenWise therefore uses a practical combination of:

1. Provider model descriptions and published capabilities.
2. Model category and intended use.
3. Context-window information.
4. Relative cost and efficiency.
5. Internal quality-score estimates.
6. Known strengths and trade-offs recorded in the catalog.

These classifications are intended to make prototype cost comparisons explainable. They are not a substitute for task-specific evaluations using real workload data.

## 7. Validation Before Production Use

Before recommending a model migration in a production environment:

1. Select representative inputs from the existing workload.
2. Run the same inputs through the current and proposed models.
3. Compare accuracy, output consistency, and failure rates.
4. Measure latency and token consumption.
5. Review tool-use reliability for agentic workloads.
6. Confirm context-window and API compatibility.
7. Approve the migration only when the quality trade-off is acceptable.

**Important:** TokenWise provides estimated cost and model-selection guidance. Actual quality must be validated by the workload owner.