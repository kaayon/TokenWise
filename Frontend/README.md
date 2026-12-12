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
- Structured workload extraction through AI integration.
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
FRONTEND/SRC
|   App.css
|   App.jsx
|   index.css
|   main.jsx
|
+---assets
|       hero.png
|       react.svg
|       vite.svg
|
+---components
|   +---charts
|   |       OptimizationWaterfallChart.jsx
|   |       SpendComparisonChart.jsx
|   |
|   +---common
|   |       Badge.jsx
|   |       Button.jsx
|   |       Card.jsx
|   |       ConfirmDialog.jsx
|   |       DataTable.jsx
|   |       EmptyState.jsx
|   |       Input.jsx
|   |       Logo.jsx
|   |       MetricCard.jsx
|   |       PageHeader.jsx
|   |       PrototypeBanner.jsx
|   |       Select.jsx
|   |       Skeleton.jsx
|   |       Textarea.jsx
|   |       Tooltip.jsx
|   |
|   +---dashboard
|   |       MeterlineRecommendationCard.jsx
|   |       ModelComparisonPanel.jsx
|   |       SequentialAssumptionsPanel.jsx
|   |       WorkloadBreakdownTable.jsx
|   |
|   +---forms
|   |       LeadCaptureForm.jsx
|   |       PlainEnglishIntake.jsx
|   |       WorkloadManualBuilder.jsx
|   |
|   +---layout
|   |       AppShell.jsx
|   |       Breadcrumbs.jsx
|   |       Footer.jsx
|   |       PublicNavbar.jsx
|   |       Sidebar.jsx
|   |       Topbar.jsx
|   |
|   \---reports
|           SharePreviewCard.jsx
|
+---constants
|       navigation.js
|       providers.js
|
+---context
|       contextObjects.js
|       PreferencesContext.jsx
|       WorkloadContext.jsx
|
+---data
|       mockPricingCatalog.js
|       mockReports.js
|       mockWorkloads.js
|
+---hooks
|       useMediaQuery.js
|       usePreferences.js
|       useWorkloads.js
|
+---pages
|   +---CostAnalyzer
|   |       CostAnalyzerPage.jsx
|   |
|   +---Documentation
|   |       DocumentationPage.jsx
|   |
|   +---Landing
|   |       LandingPage.jsx
|   |
|   +---Overview
|   |       OverviewPage.jsx
|   |
|   +---Pricing
|   |       PricingPage.jsx
|   |
|   +---PublicReport
|   |       PublicReportPage.jsx
|   |
|   +---Reports
|   |       ReportsPage.jsx
|   |
|   +---Results
|   |       ResultsPage.jsx
|   |
|   \---Settings
|           SettingsPage.jsx
|
+---routes
|       AppRoutes.jsx
|
+---services
|       analysisService.js
|       apiClient.js
|       extractionService.js
|       pricingService.js
|       reportService.js
|
\---utils
        calculations.js
        clipboard.js
        filters.js
        formatters.js
        storage.js
        validation.js

## Installation and Setup

### Prerequisites
- Node.js
- npm

### 1. Navigate to the frontend directory

```bash
cd Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

## Application Architecture

The frontend follows a component-based architecture.

- **Pages:** Represent individual application screens.
- **Components:** Contain reusable UI elements.
- **Layouts:** Provide consistent application structure and navigation.
- **Services:** Handle communication with backend APIs.
- **Hooks:** Encapsulate reusable React logic.
- **Utils:** Contain formatting and helper functions.
- **Data:** Contains static or mock data used by the interface.

The frontend communicates with the backend through API services, keeping presentation logic separate from business logic.

## Development Status

The frontend is developed as the user-facing layer of the TokenWise application.

It is designed to integrate with the backend services responsible for AI-based workload extraction, cost optimisation, database operations, lead management, and report generation.

