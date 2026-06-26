import { useQuery } from '@tanstack/react-query';

import { priceHistoryService } from '../services/priceHistoryService';
import type { PriceHistoryListParams } from '../types/priceHistory';

export const priceHistoriesQueryKey = ['price-histories'] as const;

export function usePriceHistories(params: PriceHistoryListParams, enabled = true) {
  return useQuery({
    queryKey: [...priceHistoriesQueryKey, params],
    queryFn: () => priceHistoryService.listByProduct(params),
    enabled: enabled && Boolean(params.productId),
  });
}
