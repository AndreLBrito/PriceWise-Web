export type PriceHistory = {
  id: string;
  productId: string;
  storeId: string;
  price: number;
  currency: string;
  capturedAt: string;
  sourceUrl: string | null;
  createdAt: string;
  updatedAt: string | null;
};

export type AveragePriceHistory = {
  productId: string;
  averagePrice: number;
  entriesCount: number;
};

export type CreatePriceHistoryRequest = {
  productId: string;
  storeId: string;
  price: number;
  currency: string;
  capturedAt: string | null;
  sourceUrl: string | null;
};

export type PriceHistoryListParams = {
  endDate?: string;
  page: number;
  pageSize: number;
  productId: string;
  search?: string;
  sortBy?: 'price' | 'currency' | 'capturedAt' | 'createdAt';
  sortDirection?: 'asc' | 'desc';
  startDate?: string;
};
