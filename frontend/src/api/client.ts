import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import type { AccessToken } from './types';

const API_BASE_URL = '/api';
const NO_REFRESH_URLS = ['/auth/login', '/auth/register', '/auth/logout'];

type RetriableRequest = InternalAxiosRequestConfig & { _retried?: boolean };

let accessToken: string | null = null;
let onSessionExpired: (() => void) | null = null;
let refreshPromise: Promise<void> | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const setSessionExpiredHandler = (handler: (() => void) | null) => {
  onSessionExpired = handler;
};

export const refreshAccessToken = (): Promise<void> => {
  refreshPromise ??= axios
    .post<AccessToken>(`${API_BASE_URL}/auth/refresh`)
    .then((response) => {
      setAccessToken(response.data.accessToken);
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};

export const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetriableRequest | undefined;

    const shouldRefresh =
      error.response?.status === 401 &&
      request !== undefined &&
      !request._retried &&
      !NO_REFRESH_URLS.includes(request.url ?? '');

    if (!shouldRefresh) {
      return Promise.reject(error);
    }

    request._retried = true;

    try {
      await refreshAccessToken();
    } catch {
      setAccessToken(null);
      onSessionExpired?.();
      return Promise.reject(error);
    }

    return api(request);
  },
);
