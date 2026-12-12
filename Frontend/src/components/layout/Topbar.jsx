import { BookOpen, Menu, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePreferences } from '../../hooks/usePreferences'
import { Button } from '../common/Button'
import { Logo } from '../common/Logo'

export function Topbar({ title, onOpenSidebar }) {
  const { preferences } = usePreferences()

  return (
    <header className="no-print sticky top-0 z-20 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="lg:hidden">
          <Logo to="/" size="sm" />
        </div>

        <span className="hidden h-4 w-px bg-slate-200 lg:hidden" aria-hidden="true" />

        <h2 className="truncate text-sm font-semibold text-slate-900">{title}</h2>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          to="/app/settings"
          className="hidden rounded border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex"
          title="Display currency preference"
        >
          {preferences.currency}
        </Link>

        <Link
          to="/app/docs"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Docs & Methodology</span>
        </Link>

        <Link to="/app/analyzer">
          <Button size="sm" variant="primary">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New Analysis</span>
          </Button>
        </Link>
      </div>
    </header>
  )
}
