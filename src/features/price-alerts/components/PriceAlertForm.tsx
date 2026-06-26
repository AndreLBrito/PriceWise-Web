import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button, ErrorMessage, Input } from '@/components/ui';
import type { Product } from '@/features/products/types/product';

import { useCreatePriceAlert } from '../hooks/useCreatePriceAlert';
import { useUpdatePriceAlert } from '../hooks/useUpdatePriceAlert';
import { type PriceAlertFormData, priceAlertSchema } from '../schemas/priceAlertSchema';
import type { PriceAlert } from '../types/priceAlert';

type PriceAlertFormProps = {
  alert?: PriceAlert | null;
  onSuccess: (message: string) => void;
  products: Product[];
};

export function PriceAlertForm({ alert, onSuccess, products }: PriceAlertFormProps) {
  const createAlertMutation = useCreatePriceAlert();
  const updateAlertMutation = useUpdatePriceAlert();
  const isEditing = Boolean(alert);
  const isPending = createAlertMutation.isPending || updateAlertMutation.isPending;
  const isError = createAlertMutation.isError || updateAlertMutation.isError;
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<PriceAlertFormData>({
    resolver: zodResolver(priceAlertSchema),
    defaultValues: {
      productId: '',
      targetPrice: 0,
    },
  });

  useEffect(() => {
    reset({
      productId: alert?.productId ?? '',
      targetPrice: alert?.targetPrice ?? 0,
    });
  }, [alert, reset]);

  const handleSubmitAlert = handleSubmit(async (data) => {
    if (alert) {
      await updateAlertMutation.mutateAsync({
        id: alert.id,
        request: { targetPrice: data.targetPrice },
      });
      onSuccess('Alerta atualizado com sucesso.');
      return;
    }

    await createAlertMutation.mutateAsync({
      productId: data.productId,
      targetPrice: data.targetPrice,
    });
    reset();
    onSuccess('Alerta criado com sucesso.');
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmitAlert}>
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700" htmlFor="alert-product">
          Produto
        </label>
        <select
          className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          disabled={isEditing}
          id="alert-product"
          {...register('productId')}
        >
          <option value="">Selecione</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
        {errors.productId ? (
          <p className="text-sm text-red-600">{errors.productId.message}</p>
        ) : null}
      </div>
      <Input
        error={errors.targetPrice?.message}
        label="Preço alvo"
        step="0.01"
        type="number"
        {...register('targetPrice')}
      />

      {isError ? (
        <ErrorMessage message="Não foi possível salvar o alerta. Verifique os dados e tente novamente." />
      ) : null}

      <div className="flex justify-end">
        <Button isLoading={isPending} type="submit">
          {isEditing ? 'Salvar alterações' : 'Criar alerta'}
        </Button>
      </div>
    </form>
  );
}
