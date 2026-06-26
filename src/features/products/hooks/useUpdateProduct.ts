import { useMutation, useQueryClient } from '@tanstack/react-query';

import { productService } from '../services/productService';
import type { UpdateProductRequest } from '../types/product';
import { productsQueryKey } from './useProducts';

type UpdateProductVariables = {
  id: string;
  request: UpdateProductRequest;
};

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, request }: UpdateProductVariables) => productService.update(id, request),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: productsQueryKey });
      queryClient.invalidateQueries({ queryKey: ['products', 'detail', variables.id] });
    },
  });
}
