import { ArrowUpDown, ExternalLink, FileText, Search, Share2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { DataTable } from '../../components/common/DataTable'
import { EmptyState } from '../../components/common/EmptyState'
import { Input } from '../../components/common/Input'
import { PageHeader } from '../../components/common/PageHeader'
import { PrototypeBanner } from '../../components/common/PrototypeBanner'
import { Select } from '../../components/common/Select'
import { usePreferences } from '../../hooks/usePreferences'
import { useWorkloads } from '../../hooks/useWorkloads'
import { analyzeWorkloads } from '../../utils/calculations'
import { copyToClipboard } from '../../utils/clipboard'
import { filterAndSortItems } from '../../utils/filters'
import { formatCurrency, formatDate, formatPercentage } from '../../utils/formatters'

export function ReportsPage() {
  const { preferences } = usePreferences()
  const { savedReports } = useWorkloads()
  const currency = preferences.currency

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortDir, setSortDir] = useState('desc')

  const enrichedReports = useMemo(() => {
    return savedReports.map((rep) => {
      const analysis = analyzeWorkloads(rep.workloads || [])
      return {
        ...rep,
        currentMonthlySpend: analysis.summary.currentMonthlySpend,
        optimisedMonthlySpend: analysis.summary.optimisedMonthlySpend,
        monthlySavings: analysis.summary.monthlySavings,
        savingsPct: analysis.summary.savingsPct,
      }
    })
  }, [savedReports])

  const filteredReports = useMemo(() => {
    return filterAndSortItems(enrichedReports, {
      search,
      searchKeys: ['title', 'status', 'source'],
      filters: {
        status: statusFilter,
      },
      sortBy,
      sortDir,
    })
  }, [enrichedReports, search, statusFilter, sortBy, sortDir])

  const handleCopyShareLink = async (reportId) => {
    const url = `${window.location.origin}/r/${reportId}`
    const ok = await copyToClipboard(url)
    if (ok) {
      toast.success('Shareable report link copied to clipboard')
    } else {
      toast.error('Unable to copy link automatically')
    }
  }

  const columns = [
    {
      key: 'title',
      header: 'Report Title',
      render: (row) => (
        <div className="min-w-[220px]">
          <Link
            to={`/r/${row.id}`}
            className="font-medium text-slate-900 hover:underline"
          >
            {row.title}
          </Link>
          <div className="mt-0.5 text-xs text-slate-500">
            {row.source} · {row.workloadCount} workload{row.workloadCount === 1 ? '' : 's'}
          </div>
        </div>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (row) => (
        <span className="whitespace-nowrap text-xs text-slate-600">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      key: 'currentMonthlySpend',
      header: 'Current Spend',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-sm text-slate-700">
          {formatCurrency(row.currentMonthlySpend, currency)}/mo
        </span>
      ),
    },
    {
      key: 'optimisedMonthlySpend',
      header: 'Optimised Spend',
      align: 'right',
      render: (row) => (
        <span className="font-mono text-sm font-medium text-slate-900">
          {formatCurrency(row.optimisedMonthlySpend, currency)}/mo
        </span>
      ),
    },
    {
      key: 'monthlySavings',
      header: 'Monthly Savings',
      align: 'right',
      render: (row) => (
        <div className="flex flex-col items-end gap-1">
          <span className="font-mono text-sm font-semibold text-emerald-700">
            {formatCurrency(row.monthlySavings, currency)}/mo
          </span>
          <span className="text-[11px] text-slate-500">
            -{formatPercentage(row.savingsPct)}
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge
          variant={
            row.status === 'Shared'
              ? 'success'
              : row.status === 'Saved Locally'
                ? 'dark'
                : 'neutral'
          }
        >
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <Link to={`/r/${row.id}`}>
            <Button variant="secondary" size="xs">
              <ExternalLink className="h-3 w-3" />
              View
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => handleCopyShareLink(row.id)}
            title="Copy public report link"
          >
            <Share2 className="h-3 w-3" />
            Share
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="View historical inference cost audits and open or share public report snapshots."
        actions={
          <Link to="/app/analyzer">
            <Button variant="primary" size="sm">
              Create New Analysis
            </Button>
          </Link>
        }
      />

      <PrototypeBanner
        title="Prototype Report History"
        message="This table combines sample benchmark reports with snapshots saved in your browser's localStorage. Persistent server-side report storage will be connected via backend APIs."
      />

      {/* Search, Filter & Sort Controls */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              id="reports-search"
              placeholder="Search reports by title or status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              aria-label="Search reports"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <Select
            id="reports-status"
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'Analyzed', label: 'Analyzed' },
              { value: 'Shared', label: 'Shared' },
              { value: 'Saved Locally', label: 'Saved Locally' },
              { value: 'Efficient', label: 'Efficient' },
            ]}
          />
        </div>

        <div className="md:col-span-3">
          <Select
            id="reports-sort"
            aria-label="Sort reports"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'createdAt', label: 'Sort by Date' },
              { value: 'monthlySavings', label: 'Sort by Monthly Savings' },
              { value: 'currentMonthlySpend', label: 'Sort by Baseline Spend' },
              { value: 'title', label: 'Sort by Title' },
            ]}
          />
        </div>

        <div className="md:col-span-1 flex items-center justify-end">
          <Button
            variant="secondary"
            size="md"
            className="w-full"
            onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
            title={`Direction: ${sortDir === 'desc' ? 'Descending' : 'Ascending'}`}
            aria-label="Toggle sort direction"
          >
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={filteredReports}
        rowKey={(r) => r.id}
        emptyState={
          <EmptyState
            icon={FileText}
            title="No matching reports"
            description="Adjust your search or status filter, or run a new cost analysis to generate a snapshot."
          />
        }
      />
    </div>
  )
}
