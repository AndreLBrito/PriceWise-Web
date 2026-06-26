import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse } from '@/types/api';

import type { DashboardAlertsSummary, DashboardSummary } from '../types/dashboard';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível carregar os dados do dashboard.');
  }

  return response.data;
}

export const dashboardService = {
  async getSummary() {
    const { data } = await apiClient.get<ApiResponse<DashboardSummary>>(
      '/api/v1/dashboard/summary',
    );

    return unwrapApiResponse(data);
  },
  async getAlertsSummary() {
    const { data } = await apiClient.get<ApiResponse<DashboardAlertsSummary>>(
      '/api/v1/dashboard/alerts/summary',
    );

    return unwrapApiResponse(data);
  },
};
