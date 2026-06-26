import axios from 'axios';

import { apiClient } from '@/services/http/apiClient';
import type { ApiError, ApiResponse } from '@/types/api';

import type {
  AuthenticatedUser,
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  ChangePasswordRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
} from '../types/auth';

const defaultAuthErrorMessage = 'Não foi possível concluir a autenticação.';

function getApiErrorMessage(error: ApiError | string | null | undefined) {
  if (typeof error === 'string') {
    return error;
  }

  return error?.message ?? defaultAuthErrorMessage;
}

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(getApiErrorMessage(response.error));
  }

  return response.data;
}

function normalizeAuthError(error: unknown) {
  if (axios.isAxiosError<ApiResponse<unknown>>(error)) {
    return new Error(getApiErrorMessage(error.response?.data?.error));
  }

  return error instanceof Error ? error : new Error(defaultAuthErrorMessage);
}

function logLoginResponse(status: number | undefined, response?: ApiResponse<LoginResponse>) {
  if (!import.meta.env.DEV) {
    return;
  }

  console.info('[PriceWise Auth] Login response', {
    status,
    success: response?.success ?? false,
    hasAccessToken: Boolean(response?.data?.accessToken),
    hasRefreshToken: Boolean(response?.data?.refreshToken),
  });
}

export const authService = {
  async login(credentials: LoginRequest) {
    try {
      const response = await apiClient.post<ApiResponse<LoginResponse>>(
        '/api/v1/auth/login',
        credentials,
      );

      logLoginResponse(response.status, response.data);

      return unwrapApiResponse(response.data);
    } catch (error) {
      if (axios.isAxiosError<ApiResponse<LoginResponse>>(error)) {
        logLoginResponse(error.response?.status, error.response?.data);
      }

      throw normalizeAuthError(error);
    }
  },
  async refreshToken(request: RefreshTokenRequest) {
    const { data } = await apiClient.post<ApiResponse<RefreshTokenResponse>>(
      '/api/v1/auth/refresh-token',
      request,
    );

    return unwrapApiResponse(data);
  },
  async logout(request: LogoutRequest) {
    await apiClient.post<ApiResponse<Record<string, never>>>('/api/v1/auth/logout', request);
  },
  async getMe() {
    const { data } = await apiClient.get<ApiResponse<AuthenticatedUser>>('/api/v1/auth/me');

    return unwrapApiResponse(data);
  },
  async changePassword(request: ChangePasswordRequest) {
    await apiClient.post<ApiResponse<Record<string, never>>>(
      '/api/v1/auth/change-password',
      request,
    );
  },
};
