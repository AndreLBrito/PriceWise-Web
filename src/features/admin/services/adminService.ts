import { apiClient } from '@/services/http/apiClient';
import type { ApiResponse, PaginatedResponse } from '@/types/api';

import type {
  AdminUser,
  AuditLog,
  OutboxMessage,
  PriceCheckRun,
  PriceCheckStatus,
} from '../types/admin';

function unwrapApiResponse<T>(response: ApiResponse<T>) {
  if (!response.success || !response.data) {
    throw new Error(response.error?.message ?? 'Não foi possível concluir a requisição.');
  }

  return response.data;
}

export const adminService = {
  async listUsers(page = 1, pageSize = 20) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<AdminUser>>>(
      '/api/v1/admin/users',
      { params: { page, pageSize } },
    );

    return unwrapApiResponse(data);
  },
  async listAuditLogs(page = 1, pageSize = 20) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<AuditLog>>>(
      '/api/v1/admin/audit-logs',
      { params: { page, pageSize, sortBy: 'createdAt', sortDirection: 'desc' } },
    );

    return unwrapApiResponse(data);
  },
  async listOutbox(page = 1, pageSize = 20) {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<OutboxMessage>>>(
      '/api/v1/admin/outbox',
      { params: { page, pageSize, sortBy: 'createdAt', sortDirection: 'desc' } },
    );

    return unwrapApiResponse(data);
  },
  async retryOutbox(id: string) {
    const { data } = await apiClient.post<ApiResponse<OutboxMessage>>(
      `/api/v1/admin/outbox/${id}/retry`,
    );

    return unwrapApiResponse(data);
  },
  async getPriceCheckStatus() {
    const { data } = await apiClient.get<ApiResponse<PriceCheckStatus>>(
      '/api/v1/price-check/status',
    );

    return unwrapApiResponse(data);
  },
  async runPriceCheck() {
    const { data } = await apiClient.post<ApiResponse<PriceCheckRun>>('/api/v1/price-check/run');

    return unwrapApiResponse(data);
  },
};
