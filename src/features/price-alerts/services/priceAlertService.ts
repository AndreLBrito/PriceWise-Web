import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type {
  CreatePriceAlertRequest,
  PriceAlert,
  PriceAlertListParams,
  UpdatePriceAlertRequest,
} from '../types/priceAlert';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const priceAlertService = {
  async list(params: PriceAlertListParams) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<PriceAlert>>>(
      '/api/v1/price-alerts',
      {
        params: {
          page: params.page,
          pageSize: params.pageSize,
          isActive: params.isActive,
          sortBy: params.sortBy ?? 'createdAt',
          sortDirection: params.sortDirection ?? 'desc',
        },
      },
    );

    return unwrapApiResponse(data);
  },
  async getById(id: string) {
    const { data } = await apiClient.get<ApiResponse<PriceAlert>>(`/api/v1/price-alerts/${id}`);

    return unwrapApiResponse(data);
  },
  async create(request: CreatePriceAlertRequest) {
    const { data } = await apiClient.post<ApiResponse<PriceAlert>>('/api/v1/price-alerts', request);

    return unwrapApiResponse(data);
  },
  async update(id: string, request: UpdatePriceAlertRequest) {
    const { data } = await apiClient.put<ApiResponse<PriceAlert>>(
      `/api/v1/price-alerts/${id}`,
      request,
    );

    return unwrapApiResponse(data);
  },
  async remove(id: string) {
    await apiClient.delete(`/api/v1/price-alerts/${id}`);
  },
};
