import { useQuery } from '@tanstack/react-query';

import { storeService } from '../services/storeService';
import type { StoreListParams } from '../types/store';

export const storesQueryKey = ['stores'] as const;

export function useStores(params: StoreListParams) {
  return useQuery({
    queryKey: [...storesQueryKey, params],
    queryFn: () => storeService.list(params),
  });
}
