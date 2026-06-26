import { useMutation, useQueryClient } from '@tanstack/react-query';

import { priceAlertService } from '../services/priceAlertService';
import type { CreatePriceAlertRequest } from '../types/priceAlert';
import { priceAlertsQueryKey } from './usePriceAlerts';

export function useCreatePriceAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreatePriceAlertRequest) => priceAlertService.create(request),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: priceAlertsQueryKey }),
  });
}
