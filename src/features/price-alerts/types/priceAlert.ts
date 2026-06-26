export type PriceAlert = {
  id: string;
  productId: string;
  targetPrice: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type CreatePriceAlertRequest = {
  productId: string;
  targetPrice: number;
};

export type UpdatePriceAlertRequest = {
  targetPrice: number;
};

export type PriceAlertListParams = {
  isActive?: boolean;
  page: number;
  pageSize: number;
  sortBy?: 'targetPrice' | 'createdAt' | 'updatedAt' | 'isActive';
  sortDirection?: 'asc' | 'desc';
};
