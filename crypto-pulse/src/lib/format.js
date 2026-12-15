const formatUsd = (value, digits) =>
  '$' +
  value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

export function formatPrice(value) {
  if (value >= 1e6) return value >= 1e9 ? `$${(value / 1e9).toFixed(2)}B` : `$${(value / 1e6).toFixed(2)}M`
  if (value >= 1) return formatUsd(value, 2)
  if (value >= 0.01) return formatUsd(value, 4)
  return formatUsd(value, 6)
}

export function formatChange(value) {
  return `${value >= 0 ? '+' : '-'}${formatPrice(Math.abs(value))}`
}

export function formatPercent(value) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function formatVolume(value) {
  return '$' + Math.round(value).toLocaleString('en-US')
}

export function formatCompactVolume(value) {
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
  return formatVolume(value)
}
