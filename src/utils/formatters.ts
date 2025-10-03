import { Currency } from '../types/crypto';

/**
 * Format number as currency
 * @param value - Number to format
 * @param currency - Currency code (usd, eur)
 * @param decimals - Number of decimal places
 */
export const formatCurrency = (
  value: number,
  currency: Currency = 'usd',
  decimals?: number,
): string => {
  const currencySymbols: Record<Currency, string> = {
    usd: '$',
    eur: '€',
  };

  const symbol = currencySymbols[currency];

  // Auto-determine decimals based on value
  if (decimals === undefined) {
    if (value >= 1000) {
      decimals = 2;
    } else if (value >= 1) {
      decimals = 2;
    } else if (value >= 0.01) {
      decimals = 4;
    } else {
      decimals = 6;
    }
  }

  return `${symbol}${value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

/**
 * Format large numbers with abbreviations (K, M, B, T)
 * @param value - Number to format
 * @param decimals - Number of decimal places
 */
export const formatLargeNumber = (value: number, decimals: number = 2): string => {
  if (value >= 1e12) {
    return `$${(value / 1e12).toFixed(decimals)}T`;
  }
  if (value >= 1e9) {
    return `$${(value / 1e9).toFixed(decimals)}B`;
  }
  if (value >= 1e6) {
    return `$${(value / 1e6).toFixed(decimals)}M`;
  }
  if (value >= 1e3) {
    return `$${(value / 1e3).toFixed(decimals)}K`;
  }
  return `$${value.toFixed(decimals)}`;
};

/**
 * Format percentage change
 * @param value - Percentage value
 */
export const formatPercentage = (value: number): string => {
  const formatted = Math.abs(value).toFixed(2);
  const sign = value >= 0 ? '+' : '-';
  return `${sign}${formatted}%`;
};

/**
 * Format date/time
 * @param dateString - ISO date string
 * @param format - Format type
 */
export const formatDate = (dateString: string, format: 'short' | 'long' = 'short'): string => {
  const date = new Date(dateString);

  if (format === 'short') {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Get color for price change
 * @param value - Change value (positive or negative)
 * @param successColor - Color for positive change
 * @param errorColor - Color for negative change
 */
export const getChangeColor = (
  value: number,
  successColor: string,
  errorColor: string,
): string => {
  return value >= 0 ? successColor : errorColor;
};

/**
 * Truncate text with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
