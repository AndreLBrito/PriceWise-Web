import { useMutation, useQueryClient } from '@tanstack/react-query';

import { storeService } from '../services/storeService';
import type { CreateStoreRequest } from '../types/store';
import { storesQueryKey } from './useStores';

export function useCreateStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateStoreRequest) => storeService.create(request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: storesQueryKey }),
  });
}
