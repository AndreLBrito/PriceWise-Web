import { useQueries } from '@tanstack/react-query';

import { priceHistoryService } from '../services/priceHistoryService';

export function usePriceHistorySummary(productId: string | null) {
  const enabled = Boolean(productId);

  const [latestQuery, lowestQuery, averageQuery] = useQueries({
    queries: [
      {
        queryKey: ['price-history-summary', productId, 'latest'],
        queryFn: () => priceHistoryService.getLatest(productId!),
        enabled,
        retry: false,
      },
      {
        queryKey: ['price-history-summary', productId, 'lowest'],
        queryFn: () => priceHistoryService.getLowest(productId!),
        enabled,
        retry: false,
      },
      {
        queryKey: ['price-history-summary', productId, 'average'],
        queryFn: () => priceHistoryService.getAverage(productId!),
        enabled,
        retry: false,
      },
    ],
  });

  return { latestQuery, lowestQuery, averageQuery };
}
