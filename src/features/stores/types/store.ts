export type Store = {
  id: string;
  name: string;
  baseUrl: string;
  logoUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type CreateStoreRequest = {
  name: string;
  baseUrl: string;
  logoUrl: string | null;
};

export type UpdateStoreRequest = CreateStoreRequest;

export type StoreSortField = 'name' | 'baseUrl' | 'createdAt' | 'updatedAt' | 'isActive';

export type SortDirection = 'asc' | 'desc';

export type StoreListParams = {
  isActive?: boolean;
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: StoreSortField;
  sortDirection?: SortDirection;
};
