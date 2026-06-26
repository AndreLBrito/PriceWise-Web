import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { env } from '@/config/env';
import { authSessionEvents } from '@/features/auth/services/authSessionEvents';
import { authTokenStorage } from '@/features/auth/services/authTokenStorage';
import type { RefreshTokenResponse } from '@/features/auth/types/auth';
import type { ApiResponse } from '@/types/api';

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const refreshClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

let refreshTokenRequest: Promise<string | null> | null = null;

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

function isAuthenticationRequest(url?: string) {
  return Boolean(url?.includes('/auth/login') || url?.includes('/auth/refresh-token'));
}

async function refreshAccessToken() {
  const refreshToken = authTokenStorage.getRefreshToken();

  if (!refreshToken) {
    return null;
  }

  refreshTokenRequest ??= refreshClient
    .post<ApiResponse<RefreshTokenResponse>>('/api/v1/auth/refresh-token', { refreshToken })
    .then(({ data }) => {
      if (!data.success || !data.data) {
        return null;
      }

      authTokenStorage.setSession({
        accessToken: data.data.accessToken,
        refreshToken: data.data.refreshToken,
        accessTokenExpiresAtUtc: data.data.accessTokenExpiresAtUtc,
      });

      return data.data.accessToken;
    })
    .catch(() => null)
    .finally(() => {
      refreshTokenRequest = null;
    });

  return refreshTokenRequest;
}

function expireSession() {
  authTokenStorage.clearSession();
  authSessionEvents.emitSessionExpired();
}

apiClient.interceptors.request.use((config) => {
  const token = authTokenStorage.getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthenticationRequest(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const newAccessToken = await refreshAccessToken();

    if (!newAccessToken) {
      expireSession();
      return Promise.reject(error);
    }

    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

    return apiClient(originalRequest);
  },
);
