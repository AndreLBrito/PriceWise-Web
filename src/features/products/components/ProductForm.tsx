import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button, ErrorMessage, Input } from '@/components/ui';

import { useCreateProduct } from '../hooks/useCreateProduct';
import { useUpdateProduct } from '../hooks/useUpdateProduct';
import { type ProductFormData, productSchema } from '../schemas/productSchema';
import type { CreateProductRequest, Product } from '../types/product';

type ProductFormProps = {
  onSuccess: (message: string) => void;
  product?: Product | null;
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

export function ProductForm({ onSuccess, product }: ProductFormProps) {
  const createProductMutation = useCreateProduct();
  const updateProductMutation = useUpdateProduct();
  const isEditing = Boolean(product);
  const isPending = createProductMutation.isPending || updateProductMutation.isPending;
  const isError = createProductMutation.isError || updateProductMutation.isError;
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

  useEffect(() => {
    reset({
      name: product?.name ?? '',
      description: product?.description ?? '',
      brand: product?.brand ?? '',
      category: product?.category ?? '',
      productUrl: product?.productUrl ?? '',
      imageUrl: product?.imageUrl ?? '',
    });
  }, [product, reset]);

  const handleSubmitProduct = handleSubmit(async (data) => {
    const request = mapFormDataToRequest(data);

    if (product) {
      await updateProductMutation.mutateAsync({ id: product.id, request });
      onSuccess('Produto atualizado com sucesso.');
      return;
    }

    await createProductMutation.mutateAsync(request);
    reset();
    onSuccess('Produto criado com sucesso.');
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmitProduct}>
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

      {isError ? (
        <ErrorMessage message="Não foi possível salvar o produto. Verifique os dados e tente novamente." />
      ) : null}

      <div className="flex justify-end">
        <Button isLoading={isPending} type="submit">
          {isEditing ? 'Salvar alterações' : 'Criar produto'}
        </Button>
      </div>
    </form>
  );
}
