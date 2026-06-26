import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button, ErrorMessage, Input } from '@/components/ui';

import { useCreateProduct } from '../hooks/useCreateProduct';
import { type ProductFormData, productSchema } from '../schemas/productSchema';
import type { CreateProductRequest } from '../types/product';

type ProductFormProps = {
  onSuccess: () => void;
};

function emptyToNull(value?: string) {
  return value?.trim() ? value.trim() : null;
}

function mapFormDataToRequest(data: ProductFormData): CreateProductRequest {
  return {
    name: data.name.trim(),
    description: emptyToNull(data.description),
    brand: emptyToNull(data.brand),
    category: emptyToNull(data.category),
    productUrl: data.productUrl.trim(),
    imageUrl: emptyToNull(data.imageUrl),
  };
}

export function ProductForm({ onSuccess }: ProductFormProps) {
  const createProductMutation = useCreateProduct();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      brand: '',
      category: '',
      productUrl: '',
      imageUrl: '',
    },
  });

  const handleCreateProduct = handleSubmit(async (data) => {
    await createProductMutation.mutateAsync(mapFormDataToRequest(data));
    reset();
    onSuccess();
  });

  return (
    <form className="space-y-4" onSubmit={handleCreateProduct}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input error={errors.name?.message} label="Nome" {...register('name')} />
        <Input error={errors.brand?.message} label="Marca" {...register('brand')} />
        <Input error={errors.category?.message} label="Categoria" {...register('category')} />
        <Input
          error={errors.productUrl?.message}
          label="URL do produto"
          {...register('productUrl')}
        />
      </div>
      <Input error={errors.imageUrl?.message} label="URL da imagem" {...register('imageUrl')} />
      <Input error={errors.description?.message} label="Descrição" {...register('description')} />

      {createProductMutation.isError ? (
        <ErrorMessage message="Não foi possível criar o produto. Verifique os dados e tente novamente." />
      ) : null}

      <div className="flex justify-end">
        <Button isLoading={createProductMutation.isPending} type="submit">
          Criar produto
        </Button>
      </div>
    </form>
  );
}
