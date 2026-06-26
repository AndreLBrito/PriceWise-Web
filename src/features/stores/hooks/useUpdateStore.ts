import { useMutation, useQueryClient } from '@tanstack/react-query';

import { storeService } from '../services/storeService';
import type { UpdateStoreRequest } from '../types/store';
import { storesQueryKey } from './useStores';

type UpdateStoreVariables = {
  id: string;
  request: UpdateStoreRequest;
};

export function useUpdateStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateStoreVariables) => storeService.update(id, request),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: storesQueryKey });
      queryClient.invalidateQueries({ queryKey: ['stores', 'detail', variables.id] });
    },
  });
}
