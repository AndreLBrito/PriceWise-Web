export type AlertNotification = {
  id: string;
  priceAlertId: string;
  productId: string;
  priceHistoryId: string;
  triggeredPrice: number;
  targetPrice: number;
  triggeredAt: string;
  createdAt: string;
  updatedAt: string | null;
};

export type AlertNotificationListParams = {
  endDate?: string;
  page: number;
  pageSize: number;
  sortBy?: 'triggeredPrice' | 'targetPrice' | 'triggeredAt' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
  startDate?: string;
};
