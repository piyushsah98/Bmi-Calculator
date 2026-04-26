const CALLS_PER_DAY_LIMIT = 200;
const CACHE_PREFIX = 'bmi_api_cache_v1:';
const COUNT_PREFIX = 'bmi_api_calls_v1:';

function todayKey() {
  // Local calendar day (simple + predictable for localStorage use)
  return new Date().toISOString().slice(0, 10);
}

function getCountStorageKey() {
  return `${COUNT_PREFIX}${todayKey()}`;
}

function readDailyCount() {
  const raw = localStorage.getItem(getCountStorageKey());
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function writeDailyCount(nextCount) {
  localStorage.setItem(getCountStorageKey(), String(nextCount));
}

function incrementDailyCount() {
  const current = readDailyCount();
  const next = current + 1;
  writeDailyCount(next);
  return next;
}

function cacheKeyFromRequest(url, options) {
  // Do not include sensitive values (like API keys). We only include stable request shape.
  const method = (options?.method || 'GET').toUpperCase();
  const body = options?.body ? String(options.body) : '';
  return `${CACHE_PREFIX}${method}:${url}:${body}`;
}

function readCache(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (typeof parsed.expiresAt !== 'number') return null;
    if (Date.now() > parsed.expiresAt) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data ?? null;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

function writeCache(key, data, ttlMs) {
  const payload = {
    expiresAt: Date.now() + ttlMs,
    data,
  };
  localStorage.setItem(key, JSON.stringify(payload));
}

export function getDailyApiUsage() {
  const used = readDailyCount();
  return { used, limit: CALLS_PER_DAY_LIMIT, remaining: Math.max(0, CALLS_PER_DAY_LIMIT - used) };
}

export class DailyApiLimitError extends Error {
  constructor(message = 'Daily API limit reached') {
    super(message);
    this.name = 'DailyApiLimitError';
    this.code = 'DAILY_API_LIMIT_REACHED';
  }
}

/**
 * Fetch JSON with:
 * - localStorage caching (default TTL 12h)
 * - localStorage per-day call counting (max 200/day)
 *
 * Count is only incremented on actual network fetch (not cache hits).
 */
export async function limitedFetchJson(url, options = {}) {
  const {
    cacheTtlMs = 12 * 60 * 60 * 1000,
    useCache = true,
    ...fetchOptions
  } = options;

  const key = cacheKeyFromRequest(url, fetchOptions);
  if (useCache) {
    const cached = readCache(key);
    if (cached !== null) return { data: cached, fromCache: true };
  }

  const { used } = getDailyApiUsage();
  if (used >= CALLS_PER_DAY_LIMIT) {
    throw new DailyApiLimitError();
  }

  const res = await fetch(url, fetchOptions);
  incrementDailyCount();

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const err = new Error(`Request failed (${res.status})`);
    err.status = res.status;
    err.body = text;
    throw err;
  }

  const json = await res.json();
  if (useCache) writeCache(key, json, cacheTtlMs);
  return { data: json, fromCache: false };
}
