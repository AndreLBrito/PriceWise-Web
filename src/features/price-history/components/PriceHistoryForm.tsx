import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Button, ErrorMessage, Input } from '@/components/ui';
import type { Product } from '@/features/products/types/product';
import type { Store } from '@/features/stores/types/store';

import { useCreatePriceHistory } from '../hooks/useCreatePriceHistory';
import { type PriceHistoryFormData, priceHistorySchema } from '../schemas/priceHistorySchema';
import type { CreatePriceHistoryRequest } from '../types/priceHistory';

type PriceHistoryFormProps = {
  onSuccess: () => void;
  products: Product[];
  stores: Store[];
};

function emptyToNull(value?: string) {
  return value?.trim() ? value.trim() : null;
}

function mapFormDataToRequest(data: PriceHistoryFormData): CreatePriceHistoryRequest {
  return {
    productId: data.productId,
    storeId: data.storeId,
    price: data.price,
    currency: data.currency.trim().toUpperCase(),
    capturedAt: emptyToNull(data.capturedAt),
    sourceUrl: emptyToNull(data.sourceUrl),
  };
}

export function PriceHistoryForm({ onSuccess, products, stores }: PriceHistoryFormProps) {
  const createPriceHistoryMutation = useCreatePriceHistory();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<PriceHistoryFormData>({
    resolver: zodResolver(priceHistorySchema),
    defaultValues: {
      productId: '',
      storeId: '',
      price: 0,
      currency: 'BRL',
      capturedAt: '',
      sourceUrl: '',
    },
  });

  const handleSubmitPriceHistory = handleSubmit(async (data) => {
    await createPriceHistoryMutation.mutateAsync(mapFormDataToRequest(data));
    reset({ productId: data.productId, storeId: data.storeId, price: 0, currency: 'BRL' });
    onSuccess();
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmitPriceHistory}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="history-product">
            Produto
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="history-product"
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
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="history-store">
            Loja
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="history-store"
            {...register('storeId')}
          >
            <option value="">Selecione</option>
            {stores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
          {errors.storeId ? <p className="text-sm text-red-600">{errors.storeId.message}</p> : null}
        </div>
        <Input
          error={errors.price?.message}
          label="Preço"
          step="0.01"
          type="number"
          {...register('price')}
        />
        <Input
          error={errors.currency?.message}
          label="Moeda"
          maxLength={3}
          {...register('currency')}
        />
        <Input
          error={errors.capturedAt?.message}
          label="Capturado em"
          type="datetime-local"
          {...register('capturedAt')}
        />
        <Input error={errors.sourceUrl?.message} label="URL de origem" {...register('sourceUrl')} />
      </div>

      {createPriceHistoryMutation.isError ? (
        <ErrorMessage message="Não foi possível registrar o preço. Verifique os dados e tente novamente." />
      ) : null}

      <div className="flex justify-end">
        <Button isLoading={createPriceHistoryMutation.isPending} type="submit">
          Registrar preço
        </Button>
      </div>
    </form>
  );
}
