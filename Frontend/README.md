# TokenWise — Frontend

## Overview

TokenWise is an LLM Cost Optimisation platform designed to help businesses analyse their Large Language Model (LLM) API expenditure and identify opportunities to reduce costs without unnecessarily compromising output quality.

The frontend provides an interactive interface where users can enter workload information, analyse estimated API expenditure, explore alternative models, and view optimisation recommendations through a centralised dashboard.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| Vite | Frontend development and build tooling |
| Tailwind CSS | Responsive styling and UI design |
| React Router DOM | Client-side navigation |
| Lucide React | Icons |
| Recharts | Charts and data visualisation |
| React Hook Form | Form management |
| Zod | Input validation |

## Key Features

### 1. Landing Page
- Introduction to the TokenWise platform.
- Overview of its capabilities and benefits.
- Navigation to the cost analysis application.

### 2. Cost Analyzer
- Manual entry of multiple LLM workloads.
- Provider and model selection.
- Monthly request volume and token usage configuration.
- Task type and quality requirement selection.
- Prompt caching and batch eligibility configuration.

### 3. AI-Powered Workload Intake
- Plain-English workload description interface.
- Gemini-powered structured workload extraction.
- Review and correction of extracted workload information before analysis.

### 4. Optimisation Results Dashboard
- Current and estimated optimised monthly expenditure.
- Annual savings estimates.
- Model alternatives and recommendations.
- Cost-saving breakdown by optimisation method.
- Visual representation of workload expenditure.

### 5. Reports
- Generated optimisation reports.
- Report summaries and recommendations.
- Public report-sharing interface.

### 6. Lead Capture
- Email collection.
- Optional company and role information.
- Monthly expenditure range selection.

### 7. Model Pricing Catalogue
- Model and provider information.
- Pricing comparisons.
- Model alternatives for different workload requirements.

## Project Structure

```text
Frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── charts/
│   │   ├── common/
│   │   ├── dashboard/
│   │   ├── forms/
│   │   ├── layout/
│   │   └── reports/
│   ├── constants/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   │   ├── CostAnalyzer/
│   │   ├── Documentation/
│   │   ├── Landing/
│   │   ├── Overview/
│   │   ├── Pricing/
│   │   ├── PublicReport/
│   │   ├── Reports/
│   │   ├── Results/
│   │   └── Settings/
│   ├── routes/
│   ├── services/
│   └── utils/
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

### Prerequisites
- Node.js 22 or a compatible supported version.
- npm.

### 1. Navigate to the frontend directory

```bash
cd Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the environment

Create a `.env` file if you need to connect to a separately deployed backend:

```env
VITE_API_BASE_URL=http://localhost:4000
```

For local development using the configured Vite proxy, leave `VITE_API_BASE_URL` blank.

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

### 6. Run lint checks

```bash
npm run lint
```

## Application Architecture

The frontend follows a component-based architecture.

- **Pages:** Represent individual application screens.
- **Components:** Contain reusable UI elements.
- **Layouts:** Provide consistent application structure and navigation.
- **Services:** Handle communication with backend APIs.
- **Hooks:** Encapsulate reusable React logic.
- **Utils:** Contain formatting and helper functions.
- **Data:** Contains static or sample data used by the interface.

The frontend communicates with the Express backend through API services, keeping presentation logic separate from business logic.

## Development Status

The TokenWise frontend is integrated with the Express backend for workload extraction, deterministic cost analysis, pricing information, and report-related operations.

The application supports manual workload entry, Gemini-powered natural-language extraction, user review of extracted data, cost optimisation dashboards, and report interfaces.

**Current prototype limitations:**
- Pricing data is sample reference data and requires verification before financial use.
- Backend report and lead storage currently uses in-memory data and is not persistent.
- Transactional email delivery and production database integration are not yet implemented.
- Production deployment and environment configuration are separate from local development.
