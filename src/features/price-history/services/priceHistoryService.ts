import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type {
  AveragePriceHistory,
  CreatePriceHistoryRequest,
  PriceHistory,
  PriceHistoryListParams,
} from '../types/priceHistory';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const priceHistoryService = {
  async create(request: CreatePriceHistoryRequest) {
    const { data } = await apiClient.post<ApiResponse<PriceHistory>>(
      '/api/v1/price-histories',
      request,
    );

    return unwrapApiResponse(data);
  },
  async listByProduct(params: PriceHistoryListParams) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<PriceHistory>>>(
      `/api/v1/products/${params.productId}/price-histories`,
      {
        params: {
          page: params.page,
          pageSize: params.pageSize,
          search: params.search || undefined,
          startDate: params.startDate || undefined,
          endDate: params.endDate || undefined,
          sortBy: params.sortBy ?? 'capturedAt',
          sortDirection: params.sortDirection ?? 'desc',
        },
      },
    );

    return unwrapApiResponse(data);
  },
  async getLatest(productId: string) {
    const { data } = await apiClient.get<ApiResponse<PriceHistory>>(
      `/api/v1/products/${productId}/price-histories/latest`,
    );

    return unwrapApiResponse(data);
  },
  async getLowest(productId: string) {
    const { data } = await apiClient.get<ApiResponse<PriceHistory>>(
      `/api/v1/products/${productId}/price-histories/lowest`,
    );

    return unwrapApiResponse(data);
  },
  async getAverage(productId: string) {
    const { data } = await apiClient.get<ApiResponse<AveragePriceHistory>>(
      `/api/v1/products/${productId}/price-histories/average`,
    );

    return unwrapApiResponse(data);
  },
};
