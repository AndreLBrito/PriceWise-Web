import { useQuery } from '@tanstack/react-query';

import { priceAlertService } from '../services/priceAlertService';
import type { PriceAlertListParams } from '../types/priceAlert';

export const priceAlertsQueryKey = ['price-alerts'] as const;

export function usePriceAlerts(params: PriceAlertListParams) {
  return useQuery({
    queryKey: [...priceAlertsQueryKey, params],
    queryFn: () => priceAlertService.list(params),
  });
}
