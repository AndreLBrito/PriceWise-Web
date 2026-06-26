import { useMutation, useQueryClient } from '@tanstack/react-query';

import { notificationChannelService } from '../services/notificationChannelService';
import type { UpdateNotificationChannelRequest } from '../types/notificationChannel';
import { notificationChannelsQueryKey } from './useNotificationChannels';

type UpdateNotificationChannelVariables = {
  id: string;
  request: UpdateNotificationChannelRequest;
};

export function useUpdateNotificationChannel() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateNotificationChannelVariables) =>
      notificationChannelService.update(id, request),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: notificationChannelsQueryKey });
      queryClient.invalidateQueries({
        queryKey: ['notification-channels', 'detail', variables.id],
      });
    },
  });
}
