// Webapp request helper - avoids // or missing /api
export function buildApiUrl(base: string, path: string): string {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

// Usage examples:
// buildApiUrl(API_URL, '/auth/google-login')
// buildApiUrl(API_URL, 'auth/google-login')
// buildApiUrl('https://api-staging.influmojo.com/api', '/auth/google-login')
// Result: 'https://api-staging.influmojo.com/api/auth/google-login'

// Validation helper
export function validateApiUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.pathname.includes('/api');
  } catch {
    return false;
  }
}

// Debug helper
export function logApiUrl(base: string, path: string): string {
  const result = buildApiUrl(base, path);
  console.log(`🔗 API URL: ${base} + ${path} = ${result}`);
  return result;
}
