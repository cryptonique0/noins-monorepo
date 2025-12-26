import {
  formatAddress,
  isValidAddress,
  formatNumber,
  formatRelativeTime,
  formatDate,
  truncateText,
  calculatePercentage,
  debounce,
  deepClone,
  sleep,
  retryWithBackoff,
} from './helpers';

describe('formatAddress', () => {
  it('should format address correctly', () => {
    const address = '0x1234567890123456789012345678901234567890';
    expect(formatAddress(address)).toBe('0x1234...7890');
    expect(formatAddress(address, 6)).toBe('0x123456...567890');
  });

  it('should return empty string for empty input', () => {
    expect(formatAddress('')).toBe('');
  });

  it('should return full address if too short', () => {
    const short = '0x123456';
    expect(formatAddress(short)).toBe(short);
  });
});

describe('isValidAddress', () => {
  it('should validate correct addresses', () => {
    expect(isValidAddress('0x1234567890123456789012345678901234567890')).toBe(true);
    expect(isValidAddress('0xABCDEF1234567890123456789012345678901234')).toBe(true);
  });

  it('should reject invalid addresses', () => {
    expect(isValidAddress('invalid')).toBe(false);
    expect(isValidAddress('0x123')).toBe(false);
    expect(isValidAddress('1234567890123456789012345678901234567890')).toBe(false);
  });
});

describe('formatNumber', () => {
  it('should format numbers with commas', () => {
    expect(formatNumber(1234567.89)).toBe('1,234,567.89');
    expect(formatNumber(1000, 0)).toBe('1,000');
    expect(formatNumber(0.123, 3)).toBe('0.123');
  });
});

describe('formatRelativeTime', () => {
  const now = Date.now() / 1000;

  it('should format relative time correctly', () => {
    expect(formatRelativeTime(now - 30)).toBe('Just now');
    expect(formatRelativeTime(now - 120)).toContain('minutes ago');
    expect(formatRelativeTime(now - 7200)).toContain('hours ago');
    expect(formatRelativeTime(now - 86400)).toContain('day');
  });
});

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-15T12:30:00');
    const formatted = formatDate(date);
    expect(formatted).toContain('Jan');
    expect(formatted).toContain('15');
    expect(formatted).toContain('2024');
  });

  it('should include time when requested', () => {
    const date = new Date('2024-01-15T12:30:00');
    const formatted = formatDate(date, true);
    expect(formatted).toContain('12:30');
  });
});

describe('truncateText', () => {
  it('should truncate long text', () => {
    expect(truncateText('This is a long text', 10)).toBe('This is a...');
  });

  it('should not truncate short text', () => {
    expect(truncateText('Short', 10)).toBe('Short');
  });
});

describe('calculatePercentage', () => {
  it('should calculate percentage correctly', () => {
    expect(calculatePercentage(25, 100)).toBe('25.00%');
    expect(calculatePercentage(1, 3, 0)).toBe('33%');
    expect(calculatePercentage(50, 200, 1)).toBe('25.0%');
  });

  it('should handle zero total', () => {
    expect(calculatePercentage(10, 0)).toBe('0%');
  });
});

describe('debounce', () => {
  jest.useFakeTimers();

  it('should debounce function calls', () => {
    const mockFn = jest.fn();
    const debounced = debounce(mockFn, 300);

    debounced();
    debounced();
    debounced();

    expect(mockFn).not.toHaveBeenCalled();

    jest.advanceTimersByTime(300);

    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  jest.useRealTimers();
});

describe('deepClone', () => {
  it('should deep clone objects', () => {
    const original = { a: 1, b: { c: 2 } };
    const cloned = deepClone(original);

    expect(cloned).toEqual(original);
    expect(cloned).not.toBe(original);
    expect(cloned.b).not.toBe(original.b);
  });
});

describe('sleep', () => {
  it('should delay execution', async () => {
    const start = Date.now();
    await sleep(100);
    const end = Date.now();
    expect(end - start).toBeGreaterThanOrEqual(90);
  });
});

describe('retryWithBackoff', () => {
  it('should retry on failure', async () => {
    let attempts = 0;
    const mockFn = jest.fn(async () => {
      attempts++;
      if (attempts < 3) throw new Error('Fail');
      return 'success';
    });

    const result = await retryWithBackoff(mockFn, 3, 10);
    expect(result).toBe('success');
    expect(attempts).toBe(3);
  });

  it('should throw after max retries', async () => {
    const mockFn = jest.fn(async () => {
      throw new Error('Always fail');
    });

    await expect(retryWithBackoff(mockFn, 2, 10)).rejects.toThrow('Always fail');
    expect(mockFn).toHaveBeenCalledTimes(2);
  });
});
