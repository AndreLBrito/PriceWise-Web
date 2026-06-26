import { apiClient } from '@/services/http/apiClient';

import type { LoginCredentials, LoginResponse } from '../types/auth';

export const authService = {
  async login(credentials: LoginCredentials) {
    const { data } = await apiClient.post<LoginResponse>('/auth/login', credentials);

    return data;
  },
};
