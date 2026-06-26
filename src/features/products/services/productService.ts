import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type {
  CreateProductRequest,
  Product,
  ProductListParams,
  UpdateProductRequest,
} from '../types/product';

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
          search: params.search || undefined,
          isActive: params.isActive,
          sortBy: params.sortBy ?? 'createdAt',
          sortDirection: params.sortDirection ?? 'desc',
        },
      },
    );

    return unwrapApiResponse(data);
  },
  async create(request: CreateProductRequest) {
    const { data } = await apiClient.post<ApiResponse<Product>>('/api/v1/products', request);

    return unwrapApiResponse(data);
  },
  async getById(id: string) {
    const { data } = await apiClient.get<ApiResponse<Product>>(`/api/v1/products/${id}`);

    return unwrapApiResponse(data);
  },
  async update(id: string, request: UpdateProductRequest) {
    const { data } = await apiClient.put<ApiResponse<Product>>(`/api/v1/products/${id}`, request);

    return unwrapApiResponse(data);
  },
  async remove(id: string) {
    await apiClient.delete(`/api/v1/products/${id}`);
  },
};
