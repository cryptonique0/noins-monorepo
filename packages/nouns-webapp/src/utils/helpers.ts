/**
 * Formats an Ethereum address for display by showing first and last characters
 * @param address - Full Ethereum address
 * @param chars - Number of characters to show on each side (default: 4)
 * @returns Formatted address string (e.g., "0x1234...5678")
 * 
 * @example
 * ```ts
 * formatAddress("0x1234567890123456789012345678901234567890")
 * // Returns: "0x1234...7890"
 * ```
 */
export function formatAddress(address: string, chars: number = 4): string {
  if (!address) return '';
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Validates if a string is a valid Ethereum address
 * @param address - String to validate
 * @returns True if valid Ethereum address
 * 
 * @example
 * ```ts
 * isValidAddress("0x1234567890123456789012345678901234567890") // true
 * isValidAddress("invalid") // false
 * ```
 */
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Formats a large number with thousand separators
 * @param num - Number to format
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted number string
 * 
 * @example
 * ```ts
 * formatNumber(1234567.89) // "1,234,567.89"
 * formatNumber(1000, 0) // "1,000"
 * ```
 */
export function formatNumber(num: number, decimals: number = 2): string {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Converts Wei to Ether with formatting
 * @param wei - Amount in Wei
 * @param decimals - Number of decimal places (default: 4)
 * @returns Formatted Ether string
 * 
 * @example
 * ```ts
 * import { utils } from 'ethers';
 * weiToEth(utils.parseEther("1.5")) // "1.5000"
 * ```
 */
export function weiToEth(wei: string | bigint, decimals: number = 4): string {
  const { utils } = require('ethers');
  const eth = utils.formatEther(wei);
  return parseFloat(eth).toFixed(decimals);
}

/**
 * Formats a timestamp to a relative time string (e.g., "2 hours ago")
 * @param timestamp - Unix timestamp in seconds
 * @returns Relative time string
 * 
 * @example
 * ```ts
 * formatRelativeTime(Date.now() / 1000 - 3600) // "1 hour ago"
 * ```
 */
export function formatRelativeTime(timestamp: number): string {
  const now = Date.now() / 1000;
  const diff = now - timestamp;

  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`;
  if (diff < 2592000) return `${Math.floor(diff / 604800)} weeks ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)} months ago`;
  return `${Math.floor(diff / 31536000)} years ago`;
}

/**
 * Formats a date to a human-readable string
 * @param date - Date object or timestamp
 * @param includeTime - Whether to include time (default: false)
 * @returns Formatted date string
 * 
 * @example
 * ```ts
 * formatDate(new Date()) // "Jan 1, 2024"
 * formatDate(new Date(), true) // "Jan 1, 2024 12:00 PM"
 * ```
 */
export function formatDate(date: Date | number, includeTime: boolean = false): string {
  const d = typeof date === 'number' ? new Date(date * 1000) : date;
  
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };

  if (includeTime) {
    options.hour = 'numeric';
    options.minute = '2-digit';
  }

  return d.toLocaleDateString('en-US', options);
}

/**
 * Truncates text with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length before truncation
 * @returns Truncated text
 * 
 * @example
 * ```ts
 * truncateText("This is a long text", 10) // "This is a..."
 * ```
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * Calculates percentage with formatting
 * @param value - Current value
 * @param total - Total value
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted percentage string
 * 
 * @example
 * ```ts
 * calculatePercentage(25, 100) // "25.00%"
 * calculatePercentage(1, 3, 0) // "33%"
 * ```
 */
export function calculatePercentage(
  value: number,
  total: number,
  decimals: number = 2
): string {
  if (total === 0) return '0%';
  const percentage = (value / total) * 100;
  return `${percentage.toFixed(decimals)}%`;
}

/**
 * Debounce function to limit execution rate
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 * 
 * @example
 * ```ts
 * const debouncedSearch = debounce((term) => search(term), 300);
 * ```
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Deep clone an object
 * @param obj - Object to clone
 * @returns Cloned object
 * 
 * @example
 * ```ts
 * const original = { a: 1, b: { c: 2 } };
 * const copy = deepClone(original);
 * ```
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Sleep/delay function
 * @param ms - Milliseconds to sleep
 * @returns Promise that resolves after delay
 * 
 * @example
 * ```ts
 * await sleep(1000); // Wait 1 second
 * ```
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry a function with exponential backoff
 * @param fn - Function to retry
 * @param maxRetries - Maximum number of retries (default: 3)
 * @param delay - Initial delay in ms (default: 1000)
 * @returns Promise with function result
 * 
 * @example
 * ```ts
 * const result = await retryWithBackoff(() => fetchData(), 3, 1000);
 * ```
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        await sleep(delay * Math.pow(2, i));
      }
    }
  }
  
  throw lastError!;
}
