# TokenWise — Architecture

## 1. System Overview

TokenWise is a React and Express application that estimates and compares monthly LLM workload costs. Users can enter workloads manually or describe them in plain English. Gemini extracts structured workload details, which are validated before the user reviews them and runs the deterministic cost analysis engine.

The cost engine uses a local sample pricing catalog and applies optimisation steps in sequence to avoid double-counting savings.

## 2. System Architecture

```mermaid
flowchart TD
    A[User] --> B[React + Vite Frontend]
    B --> C{Input method}
    C -->|Manual entry| D[Workload Form]
    C -->|Plain-English description| E[Extraction API]
    E --> F[Gemini API]
    F --> G[Response Normalisation]
    G --> H[Zod Validation]
    H --> I[Extracted Workload]
    I --> J[User Review and Editing]
    D --> J
    J --> K[Analysis API]
    K --> L[Deterministic Cost Engine]
    M[Local Sample Pricing Catalog] --> L
    L --> N[Optimisation Report]
    N --> B
    B --> O[Report API]
    O --> P[In-memory Report Store]
```

## 3. Request and Data Flow

### Step 1 — Workload Intake

The user creates one or more workloads through the frontend.

Each workload contains:
- Provider and model
- Monthly request volume
- Average input and output tokens
- Workload type
- Quality requirement
- Repeated input percentage
- Batch-eligible request percentage

Users can either fill in the manual workload form or submit a plain-English description.

### Step 2 — AI Extraction

For natural-language input:

1. The frontend sends the description to `POST /api/v1/workloads/extract`.
2. The Express backend passes the description to the Gemini extraction service.
3. Gemini is instructed to return structured workload data.
4. The response is normalised to handle common alternative field names and workload-type labels.
5. Zod validates the extracted values.
6. The backend returns the structured workload to the frontend.
7. The user can review and edit the extracted fields before analysis.

The application also has a fallback extraction path when Gemini is unavailable or extraction fails. Manual entry remains available.

### Step 3 — Cost Analysis

After review, the frontend sends the workload data to `POST /api/v1/analysis/run`.

The backend validates the request and passes the workloads to `costAnalysisEngine.js`. This engine performs deterministic calculations using the local pricing catalog. The LLM is not responsible for calculating costs or savings.

The optimisation sequence is:

1. **Model downgrade:** Evaluate a cheaper model allowed by the selected quality requirement.
2. **Prompt caching:** Estimate savings on repeated input where the selected model supports cached input pricing.
3. **Batch processing:** Apply the model's batch discount to the eligible share of requests where batch processing is supported.
4. **Routing:** Evaluate the applicable routing savings.
5. **Committed capacity:** Calculate an additional committed-capacity discount separately.

The primary optimised cost and monthly savings are calculated before the committed-capacity discount. This keeps committed-capacity savings separate from the main headline savings and avoids counting them twice.

### Step 4 — Report Generation and Display

The backend aggregates individual workload results into a report containing current spend, optimised spend, estimated monthly and annual savings, savings percentages, and optimisation-lever breakdowns.

The frontend displays the results and recommendations, including alternative models and their trade-offs.

Report-related endpoints are also available through the report API. Public report responses use a sanitised projection that excludes lead and contact information.

## 4. Technology Choices

| Technology | Purpose | Reason |
|---|---|---|
| React | Frontend UI | Component-based interface and reusable views |
| Vite | Frontend tooling | Fast development server and production builds |
| Tailwind CSS | Styling | Consistent styling and rapid UI development |
| React Router | Navigation | Client-side page and report navigation |
| Recharts | Data visualisation | Charts for savings and cost breakdowns |
| React Hook Form | Form handling | Manage workload input forms |
| Zod | Validation | Validate structured workload and API data |
| Node.js | Backend runtime | JavaScript across frontend and backend |
| Express | Backend API | Lightweight API routing and middleware |
| Gemini API | Natural-language extraction | Convert workload descriptions into structured data |
| Node test runner | Automated tests | Built-in test tooling without a separate test framework |

## 5. LLM Cost and Latency Controls

The LLM is used only for natural-language workload extraction. Cost calculations are handled by deterministic backend code.

Current controls include:

- The extraction request is validated before being sent to Gemini.
- The Express JSON request body is limited to 1 MB.
- Gemini responses are normalised and validated with Zod before use.
- The Gemini service retries selected rate-limit and server-error failures, with a maximum of three attempts.
- The frontend extraction request has a 30-second timeout.
- Users review extracted data before running the cost analysis.
- The extraction service can fall back to a non-LLM extraction path when the Gemini call fails.

**Current limitations:** A daily Gemini spending cap, persistent usage accounting, and dedicated IP-based rate limiting have not yet been implemented. The current retry and timeout controls do not replace those production safeguards.

## 6. Current Storage and Deployment Limitations

The current implementation is a working prototype rather than a fully production-backed SaaS platform.

- Workload state is stored in browser local storage.
- The pricing catalog is local sample data, not a live synchronised provider rate-card service.
- Report, lead, alert, and consultation records are held in backend memory.
- In-memory records are lost when the backend process restarts.
- Persistent database storage and email delivery are not yet integrated.
- The application should not be treated as a production financial quote until pricing data and assumptions have been independently verified.

## 7. Scaling to 10,000 Reports per Day

The current prototype would need several changes before handling this volume reliably.

1. **Persistent database:** Replace in-memory report and lead storage with PostgreSQL or another managed database. Add appropriate indexes and retention policies.
2. **Stateless API instances:** Keep application instances stateless and deploy multiple backend instances behind a load balancer.
3. **Background processing:** Move report generation and non-interactive tasks into a queue so that spikes do not overwhelm API requests.
4. **LLM quotas:** Introduce per-IP and per-account rate limits, request-size limits, a daily Gemini spending cap, and usage monitoring.
5. **Caching:** Cache suitable repeated extraction or pricing lookups where correctness and privacy permit.
6. **Observability:** Add structured logs, error tracking, latency metrics, and alerts for failed requests and provider outages.
7. **Pricing updates:** Maintain a verified pricing update process with source URLs, effective dates, and change history.
8. **Load testing:** Test concurrent API requests, database throughput, queue processing, and failure recovery before increasing traffic.
9. **Email delivery:** Integrate a transactional email provider with retries and delivery-status tracking.

These are proposed scaling improvements, not features currently implemented in the prototype.