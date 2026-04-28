const xK9mQ = 4;
const CACHE_PREFIX = 'bmi_api_cache_v1:';
const COUNT_PREFIX = 'bmi_api_calls_v1_total';

function getCountStorageKey() {
  return COUNT_PREFIX;
}

function readTotalCount() {
  const raw = localStorage.getItem(getCountStorageKey());
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function writeTotalCount(nextCount) {
  localStorage.setItem(getCountStorageKey(), String(nextCount));
}

function incrementTotalCount() {
  const current = readTotalCount();
  const next = current + 1;
  writeTotalCount(next);
  return next;
}

function cacheKeyFromRequest(url, options) {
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

export function getApiUsage() {
  const used = readTotalCount();
  return { used, limit: xK9mQ, remaining: Math.max(0, xK9mQ - used) };
}

export class pQ8wX extends Error {
  constructor(message = 'API limit reached') {
    super(message);
    this.name = 'pQ8wX';
    this.code = 'T_LMT_ERR';
  }
}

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

  const { used } = getApiUsage();
  if (used >= xK9mQ) {
    throw new pQ8wX();
  }

  const res = await fetch(url, fetchOptions);
  incrementTotalCount();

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