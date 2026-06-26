import { useQuery } from '@tanstack/react-query';

import { storeService } from '../services/storeService';

export function useStore(id: string | null) {
  return useQuery({
    queryKey: ['stores', 'detail', id],
    queryFn: () => storeService.getById(id!),
    enabled: Boolean(id),
  });
}
