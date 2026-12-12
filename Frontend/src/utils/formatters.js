import { CURRENCIES } from '../constants/providers'

export function getCurrencyConfig(currencyCode = 'USD') {
  return CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0]
}

export function convertFromUsd(amountUsd, currencyCode = 'USD') {
  const { rateFromUsd } = getCurrencyConfig(currencyCode)
  return Number(amountUsd || 0) * rateFromUsd
}

export function formatCurrency(amountUsd, currencyCode = 'USD', options = {}) {
  const { compact = false, decimals } = options
  const converted = convertFromUsd(amountUsd, currencyCode)

  if (compact && Math.abs(converted) >= 1000) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(converted)
  }

  const resolvedDecimals =
    typeof decimals === 'number'
      ? decimals
      : Math.abs(converted) > 0 && Math.abs(converted) < 10
        ? 2
        : Math.abs(converted) >= 1000
          ? 0
          : 2

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: resolvedDecimals,
    maximumFractionDigits: resolvedDecimals,
  }).format(converted)
}

export function formatPerMillionRate(amountUsd, currencyCode = 'USD') {
  if (amountUsd === null || amountUsd === undefined) return '—'
  const converted = convertFromUsd(amountUsd, currencyCode)
  const decimals = converted < 0.1 ? 4 : converted < 1 ? 3 : 2
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  }).format(converted)
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(Math.round(Number(value || 0)))
}

export function formatCompactNumber(value) {
  const num = Number(value || 0)
  if (num < 1000) return String(Math.round(num))
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(num)
}

export function formatTokens(tokens) {
  const num = Number(tokens || 0)
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(2)}B`
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return String(Math.round(num))
}

export function formatPercentage(value, decimals = 1) {
  const num = Number(value || 0)
  return `${num.toFixed(decimals)}%`
}

export function formatDate(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return isoString
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}
