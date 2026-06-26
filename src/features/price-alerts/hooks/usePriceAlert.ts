import { useQuery } from '@tanstack/react-query';

import { priceAlertService } from '../services/priceAlertService';

export function usePriceAlert(id: string | null) {
  return useQuery({
    queryKey: ['price-alerts', 'detail', id],
    queryFn: () => priceAlertService.getById(id!),
    enabled: Boolean(id),
  });
}
