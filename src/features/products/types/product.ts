export type Product = {
  id: string;
  name: string;
  description: string | null;
  brand: string | null;
  category: string | null;
  productUrl: string;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
};

export type CreateProductRequest = {
  name: string;
  description: string | null;
  brand: string | null;
  category: string | null;
  productUrl: string;
  imageUrl: string | null;
};

export type UpdateProductRequest = CreateProductRequest;

export type ProductListParams = {
  isActive?: boolean;
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: ProductSortField;
  sortDirection?: SortDirection;
};

export type ProductSortField =
  | 'name'
  | 'brand'
  | 'category'
  | 'createdAt'
  | 'updatedAt'
  | 'isActive';

export type SortDirection = 'asc' | 'desc';
