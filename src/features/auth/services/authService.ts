import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse } from '@/types/api';

import type {
  AuthenticatedUser,
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  ChangePasswordRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
} from '../types/auth';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const authService = {
  async login(credentials: LoginRequest) {
    const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
      '/api/v1/auth/login',
      credentials,
    );

    return unwrapApiResponse(data);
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
