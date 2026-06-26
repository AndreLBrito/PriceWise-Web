import axios from 'axios';

import { env } from '@/config/env';
import { authTokenStorage } from '@/features/auth/services/authTokenStorage';

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = authTokenStorage.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authTokenStorage.clearToken();
    }

    return Promise.reject(error);
  },
);
