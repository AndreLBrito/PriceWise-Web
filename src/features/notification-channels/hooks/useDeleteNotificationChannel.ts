import { useMutation, useQueryClient } from '@tanstack/react-query';

import { notificationChannelService } from '../services/notificationChannelService';
import { notificationChannelsQueryKey } from './useNotificationChannels';

export function useDeleteNotificationChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => notificationChannelService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationChannelsQueryKey }),
  });
}
