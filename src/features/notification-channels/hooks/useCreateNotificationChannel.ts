import { useMutation, useQueryClient } from '@tanstack/react-query';

import { notificationChannelService } from '../services/notificationChannelService';
import type { CreateNotificationChannelRequest } from '../types/notificationChannel';
import { notificationChannelsQueryKey } from './useNotificationChannels';

export function useCreateNotificationChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateNotificationChannelRequest) =>
      notificationChannelService.create(request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationChannelsQueryKey }),
  });
}
