import { forwardRef } from 'react'
import { Tooltip } from './Tooltip'

export const Input = forwardRef(function Input(
  {
    id,
    label,
    tooltip,
    helperText,
    error,
    rightAddon,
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
      <div className="relative flex items-center">
        <input
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          className={`h-9 w-full rounded-md border bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900/10 ${
            error
              ? 'border-red-400 focus:border-red-500'
              : 'border-slate-300 hover:border-slate-400 focus:border-slate-900'
          } ${rightAddon ? 'pr-12' : ''} ${className}`}
          {...props}
        />
        {rightAddon && (
          <span className="pointer-events-none absolute right-3 text-xs font-medium text-slate-400">
            {rightAddon}
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-slate-500">{helperText}</p>}
    </div>
  )
})
