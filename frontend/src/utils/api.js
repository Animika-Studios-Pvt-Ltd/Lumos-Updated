// frontend/src/utils/api.js
import { RESOURCE_PERSONS_PATH } from '@/lib/clientRoutes';

const PRODUCTION_API_ORIGIN = import.meta.env.VITE_API_URL;

const DEPLOYED_FRONTEND_HOSTS = new Set([
  'lumos-appointment.pages.dev',
  'app.lumos.in',
]);

function normalizeApiOrigin(url) {
  let origin = String(url || '').trim().replace(/\/$/, '');
  if (origin.endsWith('/api')) {
    origin = origin.replace(/\/?api\/?$/, '');
  }
  return origin;
}

/** Origin only (no /api suffix) — matches Login / ProtectedRoute */
export const getApiOrigin = () => {
  const fromEnv = normalizeApiOrigin(import.meta.env.VITE_API_URL);

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;

    if (DEPLOYED_FRONTEND_HOSTS.has(host)) {
      return PRODUCTION_API_ORIGIN;
    }

    if (
      fromEnv.includes('localhost') &&
      host !== 'localhost' &&
      host !== '127.0.0.1'
    ) {
      return PRODUCTION_API_ORIGIN;
    }

    if (host === 'localhost' || host === '127.0.0.1') {
      const port = window.location.port;
      if (!import.meta.env.DEV && (port === '5000' || port === '8000' || port === '')) {
        return window.location.origin;
      }
      return fromEnv || 'http://localhost:5000';
    }
  }

  if (fromEnv) return fromEnv;
  return import.meta.env.DEV ? 'http://localhost:5000' : PRODUCTION_API_ORIGIN;
};

/** User-friendly message when fetch() fails on mobile / bad API URL */
export function formatFetchError(err, fallback = 'Something went wrong') {
  const msg = String(err?.message || err || fallback);
  if (msg === 'Failed to fetch' || /networkerror|load failed/i.test(msg)) {
    return 'Could not connect to the server. Please check your internet connection and try again.';
  }
  if (/route not found/i.test(msg)) {
    return 'The server needs to be updated. Please try again in a few minutes or contact india.lumos@gmail.com.';
  }
  return msg || fallback;
}

/**
 * Validates the stored JWT with our backend (Mongo user, active flag, signature).
 * Refreshes `user` in localStorage from the server on success.
 */
export const verifyAuthToken = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    return { success: false, reason: 'no_token' };
  }
  const origin = getApiOrigin();
  let res;
  try {
    res = await fetch(`${origin}/api/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Network error (e.g. backend not running → ERR_CONNECTION_REFUSED)
    return { success: false, reason: 'network_error' };
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    return { success: false, ...data };
  }
  localStorage.setItem('user', JSON.stringify(data.user));
  return { success: true, user: data.user };
};

/**
 * Persist JWT + user after OAuth redirect (or any token handoff).
 * Syncs Zustand auth store so dashboards do not flash "sign in" while loading.
 */
export async function establishSessionFromToken(token) {
  if (!token) {
    return { success: false, reason: 'no_token' };
  }

  localStorage.setItem('token', token);
  const result = await verifyAuthToken();

  if (!result.success) {
    clearAuth();
    return result;
  }

  try {
    const { userAuthStore } = await import('@/store/authStore');
    userAuthStore.getState().setUser(result.user);
  } catch (err) {
    console.warn('Could not sync auth store after login:', err);
  }

  return result;
}

/**
 * Get the backend JWT token from localStorage
 */
export const getAuthToken = () => {
  const token = localStorage.getItem('token');
  if (!token) {
    console.warn('⚠️ No auth token found in localStorage');
  }
  return token;
};

/**
 * Get user data from localStorage
 */
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  return !!getAuthToken() && !!getUser();
};

/** Where users land after logout — resource persons list (public home). */
export const POST_LOGOUT_REDIRECT_URL = RESOURCE_PERSONS_PATH;

/**
 * Clear authentication data
 */
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  console.log('🧹 Auth data cleared');
};

/**
 * Call backend logout (best-effort), clear session, redirect to resource persons page.
 */
export async function performLogout() {
  try {
    const token = localStorage.getItem('token');
    if (token) {
      await fetch(`${getApiOrigin()}/api/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {});
    }
  } catch {
    /* ignore */
  }
  clearAuth();
  window.location.replace(POST_LOGOUT_REDIRECT_URL);
}

/**
 * Make an authenticated API request with backend JWT
 */
export const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  // Add Authorization header if token exists
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  // Handle full URLs or relative paths
  const url = endpoint.startsWith('http')
    ? endpoint
    : `${getApiOrigin()}${endpoint}`;

  console.log(`🌐 API Request: ${options.method || 'GET'} ${url}`);

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      console.error(`❌ API Error [${response.status}]:`, data);

      // If 401, token is invalid - clear and redirect to login
      if (response.status === 401) {
        console.error('🚫 Token expired or invalid - clearing auth data');
        clearAuth();
        window.location.href = '/';
      }

      throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    console.log(`✅ API Success: ${url}`);
    return data;
  } catch (error) {
    console.error(`❌ API Request Failed: ${url}`, error);
    throw error;
  }
};

/**
 * Convenience methods for common HTTP verbs
 */
export const api = {
  get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),

  post: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  put: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  patch: (endpoint, body) =>
    apiRequest(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),

  delete: (endpoint) =>
    apiRequest(endpoint, { method: 'DELETE' }),
};

export default api;
