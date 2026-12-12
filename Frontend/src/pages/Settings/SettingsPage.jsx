import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '../../components/common/Button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/common/Card'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { PageHeader } from '../../components/common/PageHeader'
import { Select } from '../../components/common/Select'
import { CURRENCIES } from '../../constants/providers'
import { usePreferences } from '../../hooks/usePreferences'
import { useWorkloads } from '../../hooks/useWorkloads'

export function SettingsPage() {
  const { preferences, updatePreference, resetPreferences } = usePreferences()
  const { resetAllWorkspaceData } = useWorkloads()
  const [confirmClearOpen, setConfirmClearOpen] = useState(false)

  const handleResetWorkspace = () => {
    resetAllWorkspaceData()
    resetPreferences()
    setConfirmClearOpen(false)
    toast.success('Workspace data and preferences restored to defaults')
  }

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        title="Settings"
        description="Configure currency display and local workspace behaviour. No account required."
      />

      {/* Currency Preference */}
      <Card>
        <CardHeader>
          <CardTitle>Currency Preference</CardTitle>
          <CardDescription>
            Underlying sample token rates are denominated in USD and converted for display using
            approximate reference rates.
          </CardDescription>
        </CardHeader>
        <CardContent className="max-w-sm space-y-3">
          <Select
            id="settings-currency"
            label="Display Currency"
            value={preferences.currency}
            onChange={(e) => {
              updatePreference('currency', e.target.value)
              toast.success(`Display currency changed to ${e.target.value}`)
            }}
            options={CURRENCIES.map((c) => ({
              value: c.code,
              label: `${c.label}${c.code !== 'USD' ? ` (approx. ${c.rateFromUsd}× USD)` : ''}`,
            }))}
          />
        </CardContent>
      </Card>

      {/* Display Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Display Preferences</CardTitle>
          <CardDescription>
            Adjust numeric formatting and prototype guidance banners across the workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100">
          <label className="flex cursor-pointer items-center justify-between gap-4 py-3 first:pt-0">
            <div>
              <div className="text-sm font-medium text-slate-900">Compact KPI Numbers</div>
              <div className="text-xs text-slate-500">
                Format large currency metrics as $14.2K instead of $14,200 on summary cards.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.compactNumbers}
              onChange={(e) => updatePreference('compactNumbers', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
            <div>
              <div className="text-sm font-medium text-slate-900">
                Show Sample Pricing & Prototype Notices
              </div>
              <div className="text-xs text-slate-500">
                Display reminders indicating where sample placeholder rate cards are in use.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.showSamplePricingBadge}
              onChange={(e) => updatePreference('showSamplePricingBadge', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
            />
          </label>
        </CardContent>
      </Card>

      {/* Local Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Local Workspace Data</CardTitle>
          <CardDescription>
            Workloads, saved prototype reports, and settings are stored strictly in browser
            localStorage.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-600">
            Resetting restores the 3-workload SaaS benchmark and removes locally created reports.
          </p>
          <Button variant="danger" size="sm" onClick={() => setConfirmClearOpen(true)}>
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Local Workspace
          </Button>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Reset all local workspace data?"
        description="This will restore the default sample workloads and reports, and reset currency and display preferences."
        confirmLabel="Reset Everything"
        variant="danger"
        onConfirm={handleResetWorkspace}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  )
}
