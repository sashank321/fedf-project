/**
 * Formatting utilities — currency, dates, percentages
 */

/**
 * Format a number as Indian Rupee currency
 * e.g., 200000 -> ₹2,00,000
 */
export function formatCurrency(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0';
  
  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  // Indian numbering system
  const formatted = absAmount.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });

  return `${sign}₹${formatted}`;
}

/**
 * Format currency with decimals for smaller amounts
 */
export function formatCurrencyDecimal(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0.00';

  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  const formatted = absAmount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  return `${sign}₹${formatted}`;
}

/**
 * Format a number with commas (Indian system)
 */
export function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  return num.toLocaleString('en-IN');
}

/**
 * Format a date string to a readable format
 * e.g., "2024-03-15" -> "Mar 15, 2024"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format a date to relative time
 * e.g., "2 hours ago", "Yesterday", "3 days ago"
 */
export function formatRelativeTime(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

/**
 * Format a percentage
 * e.g., 0.85 -> "85%"
 */
export function formatPercentage(value, decimals = 0) {
  if (value === null || value === undefined || isNaN(value)) return '0%';
  return `${(value * 100).toFixed(decimals)}%`;
}

/**
 * Format percentage from a raw number (already 0-100 scale)
 */
export function formatPercent(value, decimals = 1) {
  if (value === null || value === undefined || isNaN(value)) return '0%';
  return `${value.toFixed(decimals)}%`;
}

/**
 * Get current date formatted
 */
export function getCurrentDate() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Get month-year string
 */
export function getMonthYear(dateStr) {
  const date = dateStr ? new Date(dateStr) : new Date();
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}

/**
 * Abbreviate large numbers
 * e.g., 1500000 -> "15L", 25000000 -> "2.5Cr"
 */
export function abbreviateNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  const absNum = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (absNum >= 10000000) return `${sign}${(absNum / 10000000).toFixed(1)}Cr`;
  if (absNum >= 100000) return `${sign}${(absNum / 100000).toFixed(1)}L`;
  if (absNum >= 1000) return `${sign}${(absNum / 1000).toFixed(1)}K`;
  return `${sign}${absNum}`;
}
