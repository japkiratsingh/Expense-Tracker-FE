/**
 * Formatting Utilities
 * Currency, date, and number formatting
 */

import { format as dateFnsFormat, parseISO } from "date-fns";
import { DATE_FORMATS } from "@/constants";

/**
 * Format currency amount
 */
export const formatCurrency = (
  amount: number,
  currency: string = "INR",
  locale: string = "en-US"
): string => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Format number with thousands separator
 */
export const formatNumber = (value: number, decimals: number = 2): string => {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};

/**
 * Format date string
 */
export const formatDateString = (
  dateString: string,
  formatString: string = DATE_FORMATS.DISPLAY
): string => {
  try {
    const date = parseISO(dateString);
    return dateFnsFormat(date, formatString);
  } catch (error) {
    console.error("Error formatting date:", error);
    return dateString;
  }
};

/**
 * Format file size in bytes to readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Format percentage
 */
export const formatPercentage = (
  value: number,
  decimals: number = 1
): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Alias for formatDateString for convenience
 */
export const formatDate = formatDateString;
