export const APP_NAV_ITEMS = [
  {
    label: 'Overview',
    path: '/app',
    icon: 'LayoutDashboard',
    description: 'Executive summary and quick actions',
  },
  {
    label: 'Cost Analyzer',
    path: '/app/analyzer',
    icon: 'SlidersHorizontal',
    description: 'Configure workloads or describe in plain English',
  },
  {
    label: 'Results',
    path: '/app/results',
    icon: 'BarChart3',
    description: 'Sequential savings breakdown and model alternatives',
  },
  {
    label: 'Reports',
    path: '/app/reports',
    icon: 'FileText',
    description: 'Saved prototype reports and shareable snapshots',
  },
  {
    label: 'Model Pricing',
    path: '/app/pricing',
    icon: 'Database',
    description: 'Sample per-million-token pricing catalogue',
  },
  {
    label: 'Documentation',
    path: '/app/docs',
    icon: 'BookOpen',
    description: 'Calculation methodology and privacy guarantees',
  },
  {
    label: 'Settings',
    path: '/app/settings',
    icon: 'Settings',
    description: 'Currency and display preferences',
  },
]

export const PAGE_META = {
  '/app': {
    title: 'Overview',
    subtitle: 'Workspace summary, active workloads, and optimisation benchmarks',
    breadcrumbs: [{ label: 'Meterline', to: '/' }, { label: 'Overview' }],
  },
  '/app/analyzer': {
    title: 'Cost Analyzer',
    subtitle: 'Configure production LLM workloads manually or extract them from plain English',
    breadcrumbs: [
      { label: 'Overview', to: '/app' },
      { label: 'Cost Analyzer' },
    ],
  },
  '/app/results': {
    title: 'Cost Analysis Results',
    subtitle: 'Sequential savings simulation across model selection, caching, batching, and routing',
    breadcrumbs: [
      { label: 'Overview', to: '/app' },
      { label: 'Cost Analyzer', to: '/app/analyzer' },
      { label: 'Results' },
    ],
  },
  '/app/reports': {
    title: 'Reports',
    subtitle: 'Historical cost audit snapshots (prototype local storage + sample reports)',
    breadcrumbs: [{ label: 'Overview', to: '/app' }, { label: 'Reports' }],
  },
  '/app/pricing': {
    title: 'Model Pricing Catalogue',
    subtitle: 'Sample API token pricing reference across major inference providers',
    breadcrumbs: [{ label: 'Overview', to: '/app' }, { label: 'Model Pricing' }],
  },
  '/app/docs': {
    title: 'Documentation & Methodology',
    subtitle: 'How sequential cost modelling, prompt caching, and batching estimates work',
    breadcrumbs: [{ label: 'Overview', to: '/app' }, { label: 'Documentation' }],
  },
  '/app/settings': {
    title: 'Settings',
    subtitle: 'Currency, formatting, and local workspace preferences',
    breadcrumbs: [{ label: 'Overview', to: '/app' }, { label: 'Settings' }],
  },
}
