import { forwardRef } from 'react'

export const Textarea = forwardRef(function Textarea(
  { id, label, helperText, error, className = '', containerClassName = '', ...props },
  ref,
) {
  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900/10 ${
          error
            ? 'border-red-400 focus:border-red-500'
            : 'border-slate-300 hover:border-slate-400 focus:border-slate-900'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-slate-500">{helperText}</p>}
    </div>
  )
})
