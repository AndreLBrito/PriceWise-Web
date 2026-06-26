import { useQuery } from '@tanstack/react-query';

import { notificationChannelService } from '../services/notificationChannelService';

export function useNotificationChannel(id: string | null) {
  return useQuery({
    queryKey: ['notification-channels', 'detail', id],
    queryFn: () => notificationChannelService.getById(id!),
    enabled: Boolean(id),
  });
}
