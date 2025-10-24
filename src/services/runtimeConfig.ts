let cached: { API_URL: string; FACEBOOK_APP_ID?: string; GOOGLE_CLIENT_ID?: string } | null = null;

export async function loadRuntimeConfig() {
  if (cached) return cached;
  const res = await fetch('/env', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load runtime config');
  cached = await res.json();
  return cached;
}

export function clearRuntimeConfigCache() {
  cached = null;
}
