# TokenWise — LLM Cost Optimizer

TokenWise is an LLM cost optimisation platform that helps businesses understand their AI API expenditure and identify practical ways to reduce it without unnecessarily compromising output quality. Users can describe their workloads in plain English or enter them manually, then receive model recommendations and a breakdown of estimated savings from a deterministic cost analysis engine.

It is designed for developers, startups, engineering teams and businesses operating applications that rely on large language models.

## Project Overview

TokenWise analyses LLM workloads using request volume, token consumption, task type, quality requirements, repeated input and batch-processing eligibility.

The platform combines AI-assisted workload extraction with deterministic cost calculations to provide understandable, sequential optimisation recommendations.

## Key Features

### 1. Workload Management
- Add multiple LLM workloads.
- Select providers and models.
- Configure monthly requests and average token usage.
- Specify workload type and quality requirements.
- Configure repeated-input and batch-eligible percentages.
- Persist workload state in browser local storage.

### 2. AI-Powered Workload Extraction
- Describe workloads using natural language.
- Extract structured workload information using the Gemini API.
- Validate extracted data using Zod.
- Review and edit extracted values before analysis.
- Fall back to an alternative extraction path if the AI service is unavailable.

### 3. Cost Optimisation Engine
- Estimate current monthly LLM expenditure.
- Evaluate lower-cost model alternatives.
- Estimate prompt-caching savings.
- Evaluate batch-processing discounts.
- Calculate routing savings.
- Show committed-capacity savings separately.
- Avoid double-counting optimisation savings.

### 4. Results Dashboard
- Current and optimised monthly expenditure.
- Estimated monthly and annual savings.
- Workload-level recommendations.
- Alternative model comparisons and trade-offs.
- Sequential savings breakdown and visualisations.

### 5. Reports and Lead Capture
- Generate optimisation report snapshots.
- Provide public report-sharing endpoints.
- Exclude lead/contact information from public report projections.
- Provide lead-capture and consultation interfaces.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Routing | React Router |
| Charts | Recharts |
| Forms | React Hook Form |
| Validation | Zod |
| Backend | Node.js, Express |
| AI Integration | Google Gemini API |
| Testing | Node.js built-in test runner |
| Version Control | Git and GitHub |

## Project Structure

```text
TokenWise/
├── Backend/
│   ├── src/
│   │   ├── constants/
│   │   ├── data/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── services/
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── RETRO.md
└── TESTS.md
```

## Screenshots and Demo



| Screenshot | Description |
|---|---|
| `Docs/Screenshots/dashboard.png | TokenWise landing page |
| `Docs/Screenshots/cost_analyzer.png` | Workload input and configuration |
| `Docs/Screenshots/report.png` |  results Public report interface  |
| `Docs/Screenshots/data_extraction.png` | Cost analysis and optimisation results |
### Demo Video

https://youtu.be/G3K0H62Hqfg?si=5sVUKEBEgcNsAWzh

## Getting Started

### Prerequisites

- Node.js 22
- npm
- Google Gemini API key for live AI extraction

### 1. Clone the repository

```bash
git clone https://github.com/kaayon/TokenWise.git
cd TokenWise
```

### 2. Configure the backend

```bash
cd Backend
npm install
```

Copy `.env.example` to `.env` and configure:

```env
PORT=4000
CORS_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Never commit your actual `.env` file or API key.

Start the backend:

```bash
npm run dev
```

The backend runs at https://tokenwise-backend-0ujt.onrender.com?utm_source=chatgpt.com.

### 3. Configure the frontend

Open a second terminal:

```bash
cd Frontend
npm install
```

For local development, leave `VITE_API_BASE_URL` blank in the frontend environment configuration. Vite uses the configured development proxy to forward `/api` requests to the backend.

Start the frontend:

```bash
npm run dev
```

The frontend runs at https://token-wise-inky.vercel.app?utm_source=chatgpt.com.

### 4. Production build

From the frontend directory:

```bash
npm run build
```

### 5. Run backend tests

From the backend directory:

```bash
npm test
```

See [TESTS.md](TESTS.md) for the test inventory and coverage details.

## Deployment

The intended deployment setup is:

- **Frontend:** Vercel
- **Backend:** Render

Production environment variables:

**Backend**
- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `PORT`
- `CORS_ORIGIN` — set to the deployed frontend origin.

**Frontend**
- `VITE_API_BASE_URL` — set to the deployed backend URL.

The frontend must be rebuilt after changing its Vite environment variables.

**Live Application:** Pending deployment.

**Backend API:** Pending deployment.

## Engineering Trade-offs

### 1. Deterministic calculations instead of LLM-generated cost estimates

The Gemini API is used for workload extraction, while cost calculations are handled by ordinary backend code. This makes calculations easier to test, reproduce and audit.

### 2. Sequential optimisation instead of independent savings estimates

Optimisation levers are applied in sequence so that later savings are calculated against the remaining cost rather than repeatedly against the original baseline. Committed-capacity savings are shown separately.

### 3. Local sample pricing catalog instead of live provider pricing

A local catalog keeps the prototype predictable and avoids depending on external pricing APIs during every analysis. The trade-off is that prices and discount assumptions require independent verification before financial decisions.

### 4. Browser local storage instead of account-based workload storage

Local storage allows workload state to persist across browser reloads without requiring user authentication or a database. However, it does not synchronise workloads between devices or users.

### 5. Lightweight in-memory report storage instead of a persistent database

In-memory storage keeps the prototype simple and allows report-related API flows to be demonstrated without database infrastructure. Its limitation is that records are lost when the backend process restarts.

## Documentation

| Document | Description |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | System architecture, request flow and scaling |
| [BUILD_LOG.md](BUILD_LOG.md) | Six-day development log |
| [MODEL_TIERS.md](MODEL_TIERS.md) | Model quality-tier assumptions |
| [PRICING_SOURCES.md](PRICING_SOURCES.md) | Pricing sources and assumptions |
| [PROMPTS.md](PROMPTS.md) | Gemini extraction prompts and output schema |
| [RETRO.md](RETRO.md) | Development retrospective |
| [TESTS.md](TESTS.md) | Automated test documentation |

## Current Limitations

- Pricing catalog entries are sample reference data, not independently verified live provider rates.
- Report and lead records are currently stored in backend memory.
- Persistent database integration is not implemented.
- Transactional email delivery is not implemented.
- Production rate limiting and a daily Gemini spending cap remain future improvements.

TokenWise is a prototype for workload analysis and cost optimisation. Its estimated savings should be validated against current provider pricing and actual workload behaviour before being used for financial commitments.
