import { useMutation, useQueryClient } from '@tanstack/react-query';

import { productService } from '../services/productService';
import type { CreateProductRequest } from '../types/product';
import { productsQueryKey } from './useProducts';

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateProductRequest) => productService.create(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productsQueryKey });
    },
  });
}
