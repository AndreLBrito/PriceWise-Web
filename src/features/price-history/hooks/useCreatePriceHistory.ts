import { useMutation, useQueryClient } from '@tanstack/react-query';

import { priceHistoryService } from '../services/priceHistoryService';
import type { CreatePriceHistoryRequest } from '../types/priceHistory';
import { priceHistoriesQueryKey } from './usePriceHistories';

export function useCreatePriceHistory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreatePriceHistoryRequest) => priceHistoryService.create(request),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: priceHistoriesQueryKey });
      queryClient.invalidateQueries({ queryKey: ['price-history-summary', variables.productId] });
    },
  });
}
