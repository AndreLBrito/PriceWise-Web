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

export type ProductListParams = {
  page: number;
  pageSize: number;
};
