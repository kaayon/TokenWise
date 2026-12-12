import {
  BarChart3,
  BookOpen,
  Database,
  FileText,
  LayoutDashboard,
  Lock,
  Settings,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Logo } from '../common/Logo'

const NAV_LINKS = [
  { label: 'Overview', path: '/app', icon: LayoutDashboard, end: true },
  { label: 'Cost Analyzer', path: '/app/analyzer', icon: SlidersHorizontal },
  { label: 'Reports', path: '/app/reports', icon: FileText },
  { label: 'Model Pricing', path: '/app/pricing', icon: Database },
  { label: 'Documentation', path: '/app/docs', icon: BookOpen },
  { label: 'Settings', path: '/app/settings', icon: Settings },
]

export function Sidebar({ open, onClose, hasResults = false }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-slate-100 text-slate-900'
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`

  const sidebarBody = (
    <div className="flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4">
        <Logo to="/" size="sm" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </div>
        <nav aria-label="Sidebar navigation" className="space-y-1">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        {hasResults && (
          <div className="mt-6">
            <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Active Audit
            </div>
            <NavLink to="/app/results" onClick={onClose} className={linkClass}>
              <BarChart3 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Latest Results</span>
            </NavLink>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 p-3">
        <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
            <Lock className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>No login required</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Workloads stay in your browser local storage. Sample pricing active.
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="no-print hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-60">
        {sidebarBody}
      </aside>

      {/* Mobile slide-over drawer */}
      {open && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-slate-900/35" onClick={onClose} aria-hidden="true" />
          <div className="relative z-10 w-64 max-w-[85vw]">{sidebarBody}</div>
        </div>
      )}
    </>
  )
}
