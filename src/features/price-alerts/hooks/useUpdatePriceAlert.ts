import { useMutation, useQueryClient } from '@tanstack/react-query';

import { priceAlertService } from '../services/priceAlertService';
import type { UpdatePriceAlertRequest } from '../types/priceAlert';
import { priceAlertsQueryKey } from './usePriceAlerts';

type UpdatePriceAlertVariables = {
  id: string;
  request: UpdatePriceAlertRequest;
};

export function useUpdatePriceAlert() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdatePriceAlertVariables) =>
      priceAlertService.update(id, request),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: priceAlertsQueryKey });
      queryClient.invalidateQueries({ queryKey: ['price-alerts', 'detail', variables.id] });
    },
  });
}
