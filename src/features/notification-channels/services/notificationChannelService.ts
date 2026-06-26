import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type {
  CreateNotificationChannelRequest,
  NotificationChannel,
  NotificationChannelListParams,
  UpdateNotificationChannelRequest,
} from '../types/notificationChannel';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const notificationChannelService = {
  async list(params: NotificationChannelListParams) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<NotificationChannel>>>(
      '/api/v1/notification-channels',
      {
        params: {
          page: params.page,
          pageSize: params.pageSize,
          search: params.search || undefined,
          isActive: params.isActive,
          sortBy: params.sortBy ?? 'name',
          sortDirection: params.sortDirection ?? 'asc',
        },
      },
    );

    return unwrapApiResponse(data);
  },
  async getById(id: string) {
    const { data } = await apiClient.get<ApiResponse<NotificationChannel>>(
      `/api/v1/notification-channels/${id}`,
    );

    return unwrapApiResponse(data);
  },
  async create(request: CreateNotificationChannelRequest) {
    const { data } = await apiClient.post<ApiResponse<NotificationChannel>>(
      '/api/v1/notification-channels',
      request,
    );

    return unwrapApiResponse(data);
  },
  async update(id: string, request: UpdateNotificationChannelRequest) {
    const { data } = await apiClient.put<ApiResponse<NotificationChannel>>(
      `/api/v1/notification-channels/${id}`,
      request,
    );

    return unwrapApiResponse(data);
  },
  async remove(id: string) {
    await apiClient.delete(`/api/v1/notification-channels/${id}`);
  },
};
