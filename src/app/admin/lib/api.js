// Thin client for the Vetop REST API (see "Vetop API - 2-documentation.html").
// The API sends `Access-Control-Allow-Origin: *`, so the browser calls it directly.

export const API_BASE = (
  process.env.NEXT_PUBLIC_VETOP_API_URL || 'https://system.vetop.space'
).replace(/\/$/, '');

const TOKEN_KEY = 'vetop-admin-token';

/* ---------- token storage (always guarded: storage can be blocked) ---------- */
export function getToken() {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}
export function saveToken(token) {
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {}
}
export function clearToken() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

/* ---------- JWT helpers (client-side convenience only; the server enforces roles) ---------- */
export function decodeJwt(token) {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(part)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function sessionFromToken(token) {
  const p = token && decodeJwt(token);
  if (!p) return null;
  if (p.exp && p.exp * 1000 < Date.now()) return null;
  if (p.role !== 'admin') return null;
  return { token, email: p.email, id: p.sub, exp: p.exp };
}

/* ---------- never keep secrets in memory / state ---------- */
const SENSITIVE = new Set([
  'password',
  'resetPasswordToken',
  'resetPasswordExpires',
  'otp',
  'otpExpires',
  'googleId',
]);

export function scrub(value) {
  if (Array.isArray(value)) return value.map(scrub);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (!SENSITIVE.has(k)) out[k] = scrub(v);
    }
    return out;
  }
  return value;
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

let onUnauthorized = null;
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

/**
 * request('/blogs/admin', { token })
 * request('/blogs/3/reject', { method: 'PATCH', body: { reason }, token })
 */
export async function request(path, { method = 'GET', body, token, query } = {}) {
  const url = new URL(API_BASE + path);
  if (query) {
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
    });
  }

  const headers = { Accept: 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (body instanceof FormData) {
    payload = body;
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(url, { method, headers, body: payload });
  } catch {
    throw new ApiError('Network error — could not reach the Vetop API.', 0);
  }

  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    if (res.status === 401 && token && onUnauthorized) onUnauthorized();
    const msg =
      (data && typeof data === 'object' && (Array.isArray(data.message) ? data.message.join(', ') : data.message)) ||
      (typeof data === 'string' && data) ||
      (res.status === 403 ? 'You do not have permission to do this.' : `Request failed (${res.status})`);
    throw new ApiError(msg, res.status);
  }
  return scrub(data);
}

export function asList(r) {
  if (Array.isArray(r)) return r;
  if (r && Array.isArray(r.data)) return r.data;
  if (r && Array.isArray(r.items)) return r.items;
  return [];
}

export async function login(email, password) {
  const r = await request('/auth/login', { method: 'POST', body: { email, password } });
  const token =
    r?.accessToken || r?.access_token || r?.token || r?.data?.accessToken || r?.data?.access_token || r?.data?.token;
  if (!token) throw new ApiError('Unexpected response from the server.', 0);
  const session = sessionFromToken(token);
  if (!session) throw new ApiError('This account does not have administrator access.', 403);
  return session;
}

/* ---------- display helpers ---------- */
export function prettySpecialty(s) {
  return String(s)
    .replace(/^Speciality\./i, '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function fmtDate(d, withTime = false) {
  if (!d) return '—';
  const date = new Date(d);
  if (isNaN(date)) return '—';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date);
}

export function fmtNumber(n) {
  return new Intl.NumberFormat('en-US').format(Number(n) || 0);
}

export function fmtMoney(n) {
  return `${fmtNumber(Math.round(Number(n) || 0))} DZD`;
}

export function initials(name = '') {
  return (
    name
      .replace(/^dr\.?\s+/i, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || '?'
  );
}

/** Blog bodies from the API contain literal "\n" sequences. */
export function blogParagraphs(content = '') {
  return String(content)
    .replace(/\\n/g, '\n')
    .split(/\n{1,}/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (l.startsWith('#') ? { h: l.replace(/^#+\s*/, '') } : { p: l }));
}
