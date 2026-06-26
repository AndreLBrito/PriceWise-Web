import { ErrorMessage, Loading } from '@/components/ui';
import { formatDate } from '@/utils/formatDate';

import { useStore } from '../hooks/useStore';

type StoreDetailsProps = {
  storeId: string;
};

export function StoreDetails({ storeId }: StoreDetailsProps) {
  const storeQuery = useStore(storeId);
  const store = storeQuery.data;

  if (storeQuery.isLoading) {
    return <Loading label="Carregando loja..." />;
  }

  if (storeQuery.isError || !store) {
    return <ErrorMessage message="Não foi possível carregar os detalhes da loja." />;
  }

  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="text-sm font-medium text-slate-500">Nome</dt>
        <dd className="mt-1 font-semibold text-slate-950">{store.name}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Status</dt>
        <dd className="mt-1 font-semibold text-slate-950">
          {store.isActive ? 'Ativa' : 'Inativa'}
        </dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-slate-500">URL base</dt>
        <dd className="mt-1 break-all text-slate-900">{store.baseUrl}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-slate-500">URL do logo</dt>
        <dd className="mt-1 break-all text-slate-900">{store.logoUrl ?? '-'}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Criada em</dt>
        <dd className="mt-1 text-slate-900">{formatDate(store.createdAt)}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Atualizada em</dt>
        <dd className="mt-1 text-slate-900">
          {store.updatedAt ? formatDate(store.updatedAt) : '-'}
        </dd>
      </div>
    </dl>
  );
}
