import { Navigate, Route, Routes } from 'react-router-dom'
import { EmptyState } from '../components/common/EmptyState'
import { Button } from '../components/common/Button'
import { AppShell } from '../components/layout/AppShell'
import { CostAnalyzerPage } from '../pages/CostAnalyzer/CostAnalyzerPage'
import { DocumentationPage } from '../pages/Documentation/DocumentationPage'
import { LandingPage } from '../pages/Landing/LandingPage'
import { OverviewPage } from '../pages/Overview/OverviewPage'
import { PricingPage } from '../pages/Pricing/PricingPage'
import { PublicReportPage } from '../pages/PublicReport/PublicReportPage'
import { ReportsPage } from '../pages/Reports/ReportsPage'
import { ResultsPage } from '../pages/Results/ResultsPage'
import { SettingsPage } from '../pages/Settings/SettingsPage'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <EmptyState
          icon={Compass}
          title="Page not found"
          description="The requested Meterline page could not be located."
          action={
            <Link to="/app">
              <Button variant="primary">Return to Workspace</Button>
            </Link>
          }
        />
      </div>
    </div>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/app" element={<AppShell />}>
        <Route index element={<OverviewPage />} />
        <Route path="analyzer" element={<CostAnalyzerPage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="docs" element={<DocumentationPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Public Shareable Report */}
      <Route path="/r/:reportId" element={<PublicReportPage />} />
      <Route path="/share/:reportId" element={<PublicReportPage />} />

      {/* Convenience redirects */}
      <Route path="/analyzer" element={<Navigate to="/app/analyzer" replace />} />
      <Route path="/pricing" element={<Navigate to="/app/pricing" replace />} />
      <Route path="/docs" element={<Navigate to="/app/docs" replace />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
