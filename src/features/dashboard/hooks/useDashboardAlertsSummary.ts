import { useQuery } from '@tanstack/react-query';

import { dashboardService } from '../services/dashboardService';

export function useDashboardAlertsSummary() {
  return useQuery({
    queryKey: ['dashboard', 'alerts-summary'],
    queryFn: dashboardService.getAlertsSummary,
  });
}
