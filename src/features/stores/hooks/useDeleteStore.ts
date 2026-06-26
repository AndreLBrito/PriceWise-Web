import { useMutation, useQueryClient } from '@tanstack/react-query';

import { storeService } from '../services/storeService';
import { storesQueryKey } from './useStores';

export function useDeleteStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => storeService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: storesQueryKey }),
  });
}
