import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { adminService } from '../services/adminService';

export function useAdminUsers(page: number) {
  return useQuery({
    queryKey: ['admin-users', page],
    queryFn: () => adminService.listUsers(page),
  });
}

export function useAuditLogs(page: number) {
  return useQuery({
    queryKey: ['audit-logs', page],
    queryFn: () => adminService.listAuditLogs(page),
  });
}

export function useOutbox(page: number) {
  return useQuery({
    queryKey: ['outbox', page],
    queryFn: () => adminService.listOutbox(page),
  });
}

export function useRetryOutbox() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminService.retryOutbox(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outbox'] }),
  });
}

export function usePriceCheckStatus() {
  return useQuery({
    queryKey: ['price-check-status'],
    queryFn: adminService.getPriceCheckStatus,
  });
}

export function useRunPriceCheck() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminService.runPriceCheck,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['price-check-status'] }),
  });
}
