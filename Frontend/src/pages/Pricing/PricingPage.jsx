import { Database, ExternalLink, Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { DataTable } from '../../components/common/DataTable'
import { EmptyState } from '../../components/common/EmptyState'
import { Input } from '../../components/common/Input'
import { PageHeader } from '../../components/common/PageHeader'
import { PrototypeBanner } from '../../components/common/PrototypeBanner'
import { Select } from '../../components/common/Select'
import { PRICING_CATALOG_PROVIDERS } from '../../constants/providers'
import { usePreferences } from '../../hooks/usePreferences'
import {
  MODEL_PRICING_CATALOG,
  SAMPLE_PRICING_NOTICE,
  SAMPLE_PRICING_UPDATED_AT,
} from '../../data/mockPricingCatalog'
import { fetchPricingCatalog } from '../../services/pricingService'
import { filterAndSortItems } from '../../utils/filters'
import { formatDate, formatPerMillionRate } from '../../utils/formatters'

export function PricingPage() {
  const { preferences } = usePreferences()
  const currency = preferences.currency

  const [catalog, setCatalog] = useState(MODEL_PRICING_CATALOG)
  const [updatedAt, setUpdatedAt] = useState(SAMPLE_PRICING_UPDATED_AT)
  const [notice, setNotice] = useState(SAMPLE_PRICING_NOTICE)

  useEffect(() => {
    let active = true
    fetchPricingCatalog().then((res) => {
      if (!active || !res?.models) return
      setCatalog(res.models)
      if (res.updatedAt) setUpdatedAt(res.updatedAt)
      if (res.notice) setNotice(res.notice)
    })
    return () => {
      active = false
    }
  }, [])

  const [search, setSearch] = useState('')
  const [providerFilter, setProviderFilter] = useState('all')
  const [tierFilter, setTierFilter] = useState('all')
  const [availabilityFilter, setAvailabilityFilter] = useState('all')
  const [maxInputPrice, setMaxInputPrice] = useState('')
  const [maxOutputPrice, setMaxOutputPrice] = useState('')
  const [sortBy, setSortBy] = useState('inputPer1M')

  const filteredModels = useMemo(() => {
    return filterAndSortItems(catalog, {
      catalog,
    search,
      searchKeys: ['name', 'providerName', 'category'],
      filters: {
        providerId: providerFilter,
        tier: tierFilter,
        availability: (row) => {
          if (availabilityFilter === 'all') return true
          if (availabilityFilter === 'batch') return row.batchAvailable
          if (availabilityFilter === 'cached') return row.cachedInputPer1M !== null
          return row.availability === availabilityFilter
        },
        maxIn: (row) => {
          const max = parseFloat(maxInputPrice)
          if (Number.isNaN(max)) return true
          return row.inputPer1M <= max
        },
        maxOut: (row) => {
          const max = parseFloat(maxOutputPrice)
          if (Number.isNaN(max)) return true
          return row.outputPer1M <= max
        },
      },
      sortBy,
      sortDir: sortBy === 'name' ? 'asc' : 'asc',
    })
  }, [
    catalog,
    search,
    providerFilter,
    tierFilter,
    availabilityFilter,
    maxInputPrice,
    maxOutputPrice,
    sortBy,
  ])

  const resetFilters = () => {
    setSearch('')
    setProviderFilter('all')
    setTierFilter('all')
    setAvailabilityFilter('all')
    setMaxInputPrice('')
    setMaxOutputPrice('')
  }

  const columns = [
    {
      key: 'providerName',
      header: 'Provider',
      render: (row) => <span className="font-medium text-slate-800">{row.providerName}</span>,
    },
    {
      key: 'name',
      header: 'Model',
      render: (row) => (
        <div>
          <div className="font-medium text-slate-900">{row.name}</div>
          <div className="mt-0.5 text-xs text-slate-500">
            {row.contextWindow} context ·{' '}
            <span className="capitalize">{row.tier}</span> tier
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-700">{row.category}</span>
          <Badge variant={row.availability === 'GA' ? 'neutral' : 'warning'}>
            {row.availability}
          </Badge>
        </div>
      ),
    },
    {
      key: 'inputPer1M',
      header: 'Input / 1M',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-sm font-medium text-slate-900">
          {formatPerMillionRate(row.inputPer1M, currency)}
        </span>
      ),
    },
    {
      key: 'outputPer1M',
      header: 'Output / 1M',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-sm font-medium text-slate-900">
          {formatPerMillionRate(row.outputPer1M, currency)}
        </span>
      ),
    },
    {
      key: 'cachedInputPer1M',
      header: 'Cached Input / 1M',
      align: 'right',
      render: (row) =>
        row.cachedInputPer1M !== null ? (
          <span className="font-mono text-xs font-medium text-emerald-700">
            {formatPerMillionRate(row.cachedInputPer1M, currency)}
          </span>
        ) : (
          <span className="text-xs text-slate-400">Not listed</span>
        ),
    },
    {
      key: 'batchAvailable',
      header: 'Batch Pricing',
      render: (row) =>
        row.batchAvailable ? (
          <Badge variant="success">-{row.batchDiscountPct}% Async</Badge>
        ) : (
          <Badge variant="neutral">Unavailable</Badge>
        ),
    },
    {
      key: 'sourceUrl',
      header: 'Source',
      align: 'right',
      render: (row) => (
        <a
          href={row.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
        >
          <span>Pricing</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Model Pricing Catalogue"
        description={`Reference rate cards across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq, and Together AI.`}
        actions={
          <Badge variant="warning">
            Sample Catalogue · Updated {formatDate(updatedAt)}
          </Badge>
        }
      />

      <PrototypeBanner title="Sample Pricing Dataset" message={notice} />

      {/* Filters Panel */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              id="pricing-search"
              placeholder="Search models or categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              aria-label="Search models"
            />
          </div>
        </div>

        <Select
          id="pricing-provider"
          aria-label="Filter by provider"
          value={providerFilter}
          onChange={(e) => setProviderFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All Providers' },
            ...PRICING_CATALOG_PROVIDERS.map((p) => ({ value: p.id, label: p.name })),
          ]}
        />

        <Select
          id="pricing-tier"
          aria-label="Filter by model tier"
          value={tierFilter}
          onChange={(e) => setTierFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All Tiers' },
            { value: 'frontier', label: 'Frontier' },
            { value: 'mid-tier', label: 'Mid-Tier' },
            { value: 'economy', label: 'Economy' },
          ]}
        />

        <Select
          id="pricing-availability"
          aria-label="Filter by capability or availability"
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All Availability' },
            { value: 'GA', label: 'GA Only' },
            { value: 'Preview', label: 'Preview' },
            { value: 'cached', label: 'Supports Caching' },
            { value: 'batch', label: 'Supports Batch API' },
          ]}
        />

        <Select
          id="pricing-sort"
          aria-label="Sort pricing catalogue"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          options={[
            { value: 'inputPer1M', label: 'Sort: Lowest Input' },
            { value: 'outputPer1M', label: 'Sort: Lowest Output' },
            { value: 'name', label: 'Sort: Model Name' },
          ]}
        />

        <Input
          id="pricing-max-in"
          type="number"
          step="0.1"
          min="0"
          placeholder="Max input $/1M"
          value={maxInputPrice}
          onChange={(e) => setMaxInputPrice(e.target.value)}
          aria-label="Maximum input price per 1M tokens"
        />

        <Input
          id="pricing-max-out"
          type="number"
          step="0.5"
          min="0"
          placeholder="Max output $/1M"
          value={maxOutputPrice}
          onChange={(e) => setMaxOutputPrice(e.target.value)}
          aria-label="Maximum output price per 1M tokens"
        />

        <div className="flex items-center justify-between sm:col-span-2 lg:col-span-4">
          <span className="text-xs text-slate-500">
            Showing <strong className="text-slate-800">{filteredModels.length}</strong> of{' '}
            {catalog.length} sample models (last updated {formatDate(updatedAt)})
          </span>
          <Button variant="ghost" size="xs" onClick={resetFilters}>
            Clear Filters
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={filteredModels}
        rowKey={(r) => r.id}
        emptyState={
          <EmptyState
            icon={Database}
            title="No models match your filters"
            description="Try widening your max input/output price thresholds or clearing the provider filter."
            action={
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                Reset Filters
              </Button>
            }
          />
        }
      />
    </div>
  )
}
