import { useQuery } from '@tanstack/react-query';

import { productService } from '../services/productService';
import type { ProductListParams } from '../types/product';

export const productsQueryKey = ['products'] as const;

export function useProducts(params: ProductListParams) {
  return useQuery({
    queryKey: [...productsQueryKey, params],
    queryFn: () => productService.list(params),
  });
}
