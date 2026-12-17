import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PAGE_META } from '../../constants/navigation'
import { useWorkloads } from '../../hooks/useWorkloads'
import { Breadcrumbs } from './Breadcrumbs'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { lastAnalysis } = useWorkloads()

  const meta = PAGE_META[location.pathname] || {
    title: 'TokenWise Workspace',
    breadcrumbs: [{ label: 'Overview', to: '/app' }],
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        hasResults={Boolean(lastAnalysis)}
      />

      <div className="lg:pl-60">
        <Topbar title={meta.title} onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="no-print">
            <Breadcrumbs items={meta.breadcrumbs} />
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
