import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button, ErrorMessage, Input } from '@/components/ui';

import { useCreateStore } from '../hooks/useCreateStore';
import { useUpdateStore } from '../hooks/useUpdateStore';
import { type StoreFormData, storeSchema } from '../schemas/storeSchema';
import type { CreateStoreRequest, Store } from '../types/store';

type StoreFormProps = {
  onSuccess: (message: string) => void;
  store?: Store | null;
};

function emptyToNull(value?: string) {
  return value?.trim() ? value.trim() : null;
}

function mapFormDataToRequest(data: StoreFormData): CreateStoreRequest {
  return {
    name: data.name.trim(),
    baseUrl: data.baseUrl.trim(),
    logoUrl: emptyToNull(data.logoUrl),
  };
}

export function StoreForm({ onSuccess, store }: StoreFormProps) {
  const createStoreMutation = useCreateStore();
  const updateStoreMutation = useUpdateStore();
  const isEditing = Boolean(store);
  const isPending = createStoreMutation.isPending || updateStoreMutation.isPending;
  const isError = createStoreMutation.isError || updateStoreMutation.isError;
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<StoreFormData>({
    resolver: zodResolver(storeSchema),
    defaultValues: {
      name: '',
      baseUrl: '',
      logoUrl: '',
    },
  });

  useEffect(() => {
    reset({
      name: store?.name ?? '',
      baseUrl: store?.baseUrl ?? '',
      logoUrl: store?.logoUrl ?? '',
    });
  }, [reset, store]);

  const handleSubmitStore = handleSubmit(async (data) => {
    const request = mapFormDataToRequest(data);

    if (store) {
      await updateStoreMutation.mutateAsync({ id: store.id, request });
      onSuccess('Loja atualizada com sucesso.');
      return;
    }

    await createStoreMutation.mutateAsync(request);
    reset();
    onSuccess('Loja criada com sucesso.');
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmitStore}>
      <Input error={errors.name?.message} label="Nome" {...register('name')} />
      <Input error={errors.baseUrl?.message} label="URL base" {...register('baseUrl')} />
      <Input error={errors.logoUrl?.message} label="URL do logo" {...register('logoUrl')} />

      {isError ? (
        <ErrorMessage message="Não foi possível salvar a loja. Verifique os dados e tente novamente." />
      ) : null}

      <div className="flex justify-end">
        <Button isLoading={isPending} type="submit">
          {isEditing ? 'Salvar alterações' : 'Criar loja'}
        </Button>
      </div>
    </form>
  );
}
