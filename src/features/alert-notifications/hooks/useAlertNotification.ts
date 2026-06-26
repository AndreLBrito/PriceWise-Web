import { useQuery } from '@tanstack/react-query';

import { alertNotificationService } from '../services/alertNotificationService';

export function useAlertNotification(id: string | null) {
  return useQuery({
    queryKey: ['alert-notifications', 'detail', id],
    queryFn: () => alertNotificationService.getById(id!),
    enabled: Boolean(id),
  });
}
