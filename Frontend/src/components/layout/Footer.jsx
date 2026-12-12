import { Link } from 'react-router-dom'
import { Logo } from '../common/Logo'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo to="/" />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              Meterline helps engineering and finance teams audit LLM inference expenditure,
              benchmark alternative models, and quantify savings from caching, batching, and
              routing without vendor lock-in.
            </p>
            <p className="mt-4 text-[11px] text-slate-400">
              Frontend prototype · No login required · Calculations run locally in browser.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Product
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/app" className="hover:text-slate-900">
                  Overview Dashboard
                </Link>
              </li>
              <li>
                <Link to="/app/analyzer" className="hover:text-slate-900">
                  Cost Analyzer
                </Link>
              </li>
              <li>
                <Link to="/app/results" className="hover:text-slate-900">
                  Savings Results
                </Link>
              </li>
              <li>
                <Link to="/app/pricing" className="hover:text-slate-900">
                  Model Pricing Catalogue
                </Link>
              </li>
              <li>
                <Link to="/app/reports" className="hover:text-slate-900">
                  Saved Reports
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Documentation
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/app/docs#methodology" className="hover:text-slate-900">
                  Sequential Methodology
                </Link>
              </li>
              <li>
                <Link to="/app/docs#caching-batching" className="hover:text-slate-900">
                  Caching & Batching Logic
                </Link>
              </li>
              <li>
                <Link to="/app/docs#privacy" className="hover:text-slate-900">
                  Privacy & Zero-Retention
                </Link>
              </li>
              <li>
                <Link to="/app/docs#about" className="hover:text-slate-900">
                  About Meterline
                </Link>
              </li>
              <li>
                <Link to="/app/settings" className="hover:text-slate-900">
                  Workspace Settings
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Meterline Inc. (Fictional SaaS Prototype)</span>
          <span>Built with deterministic client-side cost modelling.</span>
        </div>
      </div>
    </footer>
  )
}
