import { useQuery } from '@tanstack/react-query';

import { notificationChannelService } from '../services/notificationChannelService';
import type { NotificationChannelListParams } from '../types/notificationChannel';

export const notificationChannelsQueryKey = ['notification-channels'] as const;

export function useNotificationChannels(params: NotificationChannelListParams) {
  return useQuery({
    queryKey: [...notificationChannelsQueryKey, params],
    queryFn: () => notificationChannelService.list(params),
  });
}
