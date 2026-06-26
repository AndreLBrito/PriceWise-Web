import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type {
  CreateStoreRequest,
  Store,
  StoreListParams,
  UpdateStoreRequest,
} from '../types/store';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const storeService = {
  async list(params: StoreListParams) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Store>>>('/api/v1/stores', {
      params: {
        page: params.page,
        pageSize: params.pageSize,
        search: params.search || undefined,
        isActive: params.isActive,
        sortBy: params.sortBy ?? 'createdAt',
        sortDirection: params.sortDirection ?? 'desc',
      },
    });

    return unwrapApiResponse(data);
  },
  async getById(id: string) {
    const { data } = await apiClient.get<ApiResponse<Store>>(`/api/v1/stores/${id}`);

    return unwrapApiResponse(data);
  },
  async create(request: CreateStoreRequest) {
    const { data } = await apiClient.post<ApiResponse<Store>>('/api/v1/stores', request);

    return unwrapApiResponse(data);
  },
  async update(id: string, request: UpdateStoreRequest) {
    const { data } = await apiClient.put<ApiResponse<Store>>(`/api/v1/stores/${id}`, request);

    return unwrapApiResponse(data);
  },
  async remove(id: string) {
    await apiClient.delete(`/api/v1/stores/${id}`);
  },
};
