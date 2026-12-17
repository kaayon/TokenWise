# TokenWise — Backend API

The TokenWise backend provides the API services responsible for workload extraction, request validation, deterministic LLM cost analysis, pricing information and report operations.

It is built using Node.js and Express, with Gemini integration for natural-language workload extraction and Zod for structured validation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | HTTP API and routing |
| Google Gemini API | Natural-language workload extraction |
| Zod | Request and extracted-output validation |
| dotenv | Environment variable loading |
| CORS | Frontend/backend communication |
| Node.js Test Runner | Automated testing |

## Backend Responsibilities

### 1. Workload Extraction

Endpoint: `POST /api/v1/workloads/extract`

- Accepts natural-language workload descriptions.
- Uses Gemini to extract structured workload information.
- Normalises alternative response formats.
- Validates extracted fields using Zod.
- Supports retry and fallback behaviour when extraction fails.

### 2. Cost Analysis Engine

Endpoint: `POST /api/v1/analysis/run`

The deterministic cost engine evaluates workloads using the local pricing catalog.

Optimisation stages:
1. Model downgrade.
2. Prompt caching.
3. Batch processing.
4. Routing.
5. Committed-capacity discount.

Committed-capacity savings are reported separately from the primary optimisation savings to prevent double-counting.

### 3. Pricing API

Provides access to the local model pricing catalog and supported model information.

### 4. Report and Lead APIs

Provides report creation, report retrieval, public report access and lead-related endpoints.

Public report responses use a sanitised projection to prevent contact information from being exposed.

**Storage limitation:** Reports, leads, alerts and consultation records currently use in-memory storage. They are not persistent and are lost when the backend process restarts.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/v1/workloads/extract` | Extract workload information |
| POST | `/api/v1/analysis/run` | Run cost analysis |
| GET | `/api/v1/reports` | Retrieve reports |
| POST | `/api/v1/reports` | Create report |
| GET | `/api/v1/reports/public/:id` | Retrieve public report |
| POST | `/api/v1/leads/alerts` | Submit price-alert request |
| POST | `/api/v1/leads/consultation` | Submit consultation request |

## Project Structure

```text
Backend/
├── src/
│   ├── app.js
│   ├── server.js
│   ├── constants/
│   │   └── providers.js
│   ├── data/
│   │   ├── pricingCatalog.js
│   │   └── sampleReports.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── routes/
│   │   ├── analysisRoutes.js
│   │   ├── extractionRoutes.js
│   │   ├── pricingRoutes.js
│   │   └── reportRoutes.js
│   └── services/
│       ├── costAnalysisEngine.js
│       ├── geminiExtractor.js
│       ├── reportStore.js
│       └── workloadExtractor.js
├── tests/
│   ├── api.test.js
│   ├── costAnalysisEngine.test.js
│   └── geminiExtractor.test.js
├── .env.example
└── package.json
```

## Installation and Setup

### Prerequisites
- Node.js 22
- npm
- Google Gemini API key for live AI extraction

### 1. Install dependencies

```bash
cd Backend
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env`.

Configure the following variables:

```env
PORT=4000
CORS_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Keep the actual `.env` file private. Never commit API keys to GitHub.

### 3. Start the development server

```bash
npm run dev
```

The API starts at:

`http://localhost:4000`

Check the server:

`GET http://localhost:4000/api/health`

### 4. Run automated tests

```bash
npm test
```

The project uses Node.js's built-in test runner.

See the root [TESTS.md](../TESTS.md) for test coverage and results.

## Cost Engine Design

The cost engine uses the local pricing catalog rather than asking the LLM to calculate expenditure.

This separation provides:
- Reproducible cost calculations.
- Easier unit testing.
- Transparent optimisation steps.
- Explicit separation between baseline and optimised expenditure.
- Reduced dependence on LLM output for financial calculations.

Pricing entries and discounts are prototype assumptions. Refer to the root `PRICING_SOURCES.md` and `MODEL_TIERS.md` documents for their sources and limitations.

## Error Handling and Validation

- API request bodies are validated using Zod.
- JSON request bodies are limited to 1 MB.
- Gemini extraction responses are normalised and validated before being returned.
- Selected Gemini rate-limit and server errors are retried.
- The extraction service has a fallback path when the AI provider is unavailable.

## Current Limitations

- No persistent database integration.
- No transactional email integration.
- No production-grade IP rate limiter.
- No persistent daily Gemini spending cap.
- Pricing catalog is sample reference data and requires verification.

The backend is currently a prototype API intended to demonstrate workload extraction, cost analysis and report-related workflows.