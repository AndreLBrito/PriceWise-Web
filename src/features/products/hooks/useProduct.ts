import { useQuery } from '@tanstack/react-query';

import { productService } from '../services/productService';

export function useProduct(id: string | null) {
  return useQuery({
    queryKey: ['products', 'detail', id],
    queryFn: () => productService.getById(id!),
    enabled: Boolean(id),
  });
}
