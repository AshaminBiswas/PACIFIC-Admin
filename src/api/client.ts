/// <reference types="vite/client" />
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper for JWT exp decoding
export function parseJwtExpiry(token: string): number | null {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const parsed = JSON.parse(jsonPayload);
    return parsed.exp ? parsed.exp * 1000 : null; // in ms
  } catch {
    return null;
  }
}

export function clearStoredAuthSession() {
  localStorage.removeItem('pacific_access_token');
  localStorage.removeItem('pacific_refresh_token');
  localStorage.removeItem('pacific_session_token');
  localStorage.removeItem('pacific_user');
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('pacific:auth-cleared'));
  }
}

export const clearSessionAndRedirect = () => {
  clearStoredAuthSession();

  const path = window.location.pathname;
  const isPublicRoute =
    path.includes('/login') ||
    path.includes('/verify') ||
    path.includes('/acknowledge-receipt');

  if (!isPublicRoute) {
    window.location.href = '/login';
  }
};

// Single-flight refresh mutex shared across request interceptor, 401 interceptor, and AdminAuthContext
let activeRefreshPromise: Promise<string | null> | null = null;

export async function refreshAccessToken(): Promise<string | null> {
  if (activeRefreshPromise) {
    return activeRefreshPromise;
  }

  const refreshToken = localStorage.getItem('pacific_refresh_token');
  if (!refreshToken) {
    return null;
  }

  activeRefreshPromise = (async () => {
    try {
      const { data } = await axios.post(
        `${API_URL}/auth/refresh`,
        { refreshToken },
        {
          withCredentials: true,
          timeout: 60000,
          headers: { 'Content-Type': 'application/json' },
        }
      );

      const newAccessToken = data?.data?.accessToken;
      const newRefreshToken = data?.data?.refreshToken;

      if (!newAccessToken) {
        throw new Error('No access token returned from refresh service');
      }

      localStorage.setItem('pacific_access_token', newAccessToken);
      if (newRefreshToken) {
        localStorage.setItem('pacific_refresh_token', newRefreshToken);
      }

      return newAccessToken;
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 401 || status === 403) {
        clearSessionAndRedirect();
      }
      return null;
    } finally {
      activeRefreshPromise = null;
    }
  })();

  return activeRefreshPromise;
}

// Attach token to every outgoing request (and pre-refresh expired access tokens cleanly)
apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const url = config.url || '';
  const isAuthEndpoint =
    url.includes('/auth/login') ||
    url.includes('/auth/refresh') ||
    url.includes('/auth/2fa') ||
    url.includes('/auth/first-time');

  let token = localStorage.getItem('pacific_access_token');
  if (!token) {
    try {
      let supaToken = localStorage.getItem('sb-bcbswbzbtskvmdqmgrjm-auth-token');
      if (!supaToken) {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith('sb-') && k.endsWith('-auth-token')) {
            supaToken = localStorage.getItem(k);
            break;
          }
        }
      }
      if (supaToken) {
        const parsed = JSON.parse(supaToken);
        const supaAccess = parsed?.access_token;
        if (typeof supaAccess === 'string') {
          token = supaAccess;
          localStorage.setItem('pacific_access_token', supaAccess);
        }
      }
    } catch {}
  }

  if (token && !isAuthEndpoint) {
    const exp = parseJwtExpiry(token);
    if (exp && exp <= Date.now()) {
      const refreshed = await refreshAccessToken();
      token = refreshed || null;
    }
  }

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  const sessionToken = localStorage.getItem('pacific_session_token');
  if (sessionToken && config.headers) {
    config.headers['x-session-token'] = sessionToken;
  }
  return config;
});

// Response interceptor with single-flight auto-refresh & cold-start retry for GET/HEAD
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean; _networkRetry?: boolean })
      | undefined;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const method = (originalRequest.method || 'GET').toUpperCase();
    const isIdempotent = method === 'GET' || method === 'HEAD';
    const isTransientTimeoutOrNetwork =
      !error.response &&
      (error.code === 'ECONNABORTED' ||
        error.message?.includes('timeout') ||
        error.message === 'Network Error');

    if (isIdempotent && isTransientTimeoutOrNetwork && !originalRequest._networkRetry) {
      originalRequest._networkRetry = true;
      return apiClient(originalRequest);
    }

    const is401 = error.response?.status === 401;
    const url = originalRequest.url || '';
    const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/refresh');

    if (is401 && !originalRequest._retry && !isAuthEndpoint) {
      const refreshToken = localStorage.getItem('pacific_refresh_token');

      if (!refreshToken) {
        clearSessionAndRedirect();
        return Promise.reject(error);
      }

      originalRequest._retry = true;
      const newToken = await refreshAccessToken();

      if (newToken) {
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }
        return apiClient(originalRequest);
      }

      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
