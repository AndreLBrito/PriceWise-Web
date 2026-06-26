import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type { CreateProductRequest, Product, ProductListParams } from '../types/product';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const productService = {
  async list(params: ProductListParams) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Product>>>(
      '/api/v1/products',
      {
        params: {
          page: params.page,
          pageSize: params.pageSize,
          sortBy: 'createdAt',
          sortDirection: 'desc',
        },
      },
    );

    return unwrapApiResponse(data);
  },
  async create(request: CreateProductRequest) {
    const { data } = await apiClient.post<ApiResponse<Product>>('/api/v1/products', request);

    return unwrapApiResponse(data);
  },
};
