
export function toJwtExpires(
  value: string | undefined,
  fallback = '3600s',
): string {
  // Simply return the value or fallback as a plain string
  // NestJS v11 JWT module expects: '1h', '7d', '3600s', or number
  return value ?? fallback;
}

// Example usage with your .env:
// JWT_EXPIRES_IN=1h  ->  toJwtExpires('1h') returns '1h' ✓

/**
 * Alternative: Convert everything to seconds (number)
 */
export function toJwtExpiresInSeconds(
  value: string | number | undefined,
  defaultSeconds: number = 3600,
): number {
  if (!value) {
    return defaultSeconds;
  }

  if (typeof value === 'number') {
    return value;
  }

  // Parse string with time units
  const match = value.match(/^(\d+)([smhd]?)$/);
  if (!match) {
    return defaultSeconds;
  }

  const num = parseInt(match[1], 10);
  const unit = match[2] || 's';

  const multipliers: Record<string, number> = {
    s: 1,
    m: 60,
    h: 3600,
    d: 86400,
  };

  return num * (multipliers[unit] || 1);
}