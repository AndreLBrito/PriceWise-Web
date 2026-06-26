import { useQuery } from '@tanstack/react-query';

import { alertNotificationService } from '../services/alertNotificationService';
import type { AlertNotificationListParams } from '../types/alertNotification';

export function useAlertNotifications(params: AlertNotificationListParams) {
  return useQuery({
    queryKey: ['alert-notifications', params],
    queryFn: () => alertNotificationService.list(params),
  });
}
