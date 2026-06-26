import { useMutation, useQueryClient } from '@tanstack/react-query';

import { priceAlertService } from '../services/priceAlertService';
import { priceAlertsQueryKey } from './usePriceAlerts';

export function useDeletePriceAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => priceAlertService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: priceAlertsQueryKey }),
  });
}
