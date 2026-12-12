import { ChevronDown } from 'lucide-react'
import { forwardRef } from 'react'
import { Tooltip } from './Tooltip'

export const Select = forwardRef(function Select(
  {
    id,
    label,
    tooltip,
    helperText,
    error,
    options = [],
    className = '',
    containerClassName = '',
    ...props
  },
  ref,
) {
  return (
    <div className={containerClassName}>
      {label && (
        <div className="mb-1.5 flex items-center gap-1.5">
          <label htmlFor={id} className="block text-xs font-medium text-slate-700">
            {label}
          </label>
          {tooltip && <Tooltip content={tooltip} label={`${label} info`} />}
        </div>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          className={`h-9 w-full appearance-none rounded-md border bg-white pl-3 pr-8 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900/10 ${
            error
              ? 'border-red-400 focus:border-red-500'
              : 'border-slate-300 hover:border-slate-400 focus:border-slate-900'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-slate-500">{helperText}</p>}
    </div>
  )
})
