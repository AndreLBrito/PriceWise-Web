import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type { AlertNotification, AlertNotificationListParams } from '../types/alertNotification';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const alertNotificationService = {
  async list(params: AlertNotificationListParams) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<AlertNotification>>>(
      '/api/v1/alert-notifications',
      {
        params: {
          page: params.page,
          pageSize: params.pageSize,
          startDate: params.startDate || undefined,
          endDate: params.endDate || undefined,
          sortBy: params.sortBy ?? 'triggeredAt',
          sortDirection: params.sortDirection ?? 'desc',
        },
      },
    );

    return unwrapApiResponse(data);
  },
  async getById(id: string) {
    const { data } = await apiClient.get<ApiResponse<AlertNotification>>(
      `/api/v1/alert-notifications/${id}`,
    );

    return unwrapApiResponse(data);
  },
};
