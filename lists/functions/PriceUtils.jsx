/**
 * Parse a user-entered or stored price value into a non-negative number rounded to 2 decimals.
 */
export function parsePrice(value) {
  if (value === null || value === undefined || value === '') return 0;
  const normalized = typeof value === 'string' ? value.replace(',', '.').trim() : value;
  const num = Number(normalized);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.round(num * 100) / 100;
}

/**
 * Format a numeric price in Euros for display.
 */
export function formatPrice(value) {
  return `${parsePrice(value).toFixed(2)} €`;
}
