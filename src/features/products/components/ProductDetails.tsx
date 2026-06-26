import { ErrorMessage, Loading } from '@/components/ui';
import { formatDate } from '@/utils/formatDate';

import { useProduct } from '../hooks/useProduct';

type ProductDetailsProps = {
  productId: string;
};

export function ProductDetails({ productId }: ProductDetailsProps) {
  const productQuery = useProduct(productId);
  const product = productQuery.data;

  if (productQuery.isLoading) {
    return <Loading label="Carregando produto..." />;
  }

  if (productQuery.isError || !product) {
    return <ErrorMessage message="Não foi possível carregar os detalhes do produto." />;
  }

  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="text-sm font-medium text-slate-500">Nome</dt>
        <dd className="mt-1 font-semibold text-slate-950">{product.name}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Status</dt>
        <dd className="mt-1 font-semibold text-slate-950">
          {product.isActive ? 'Ativo' : 'Inativo'}
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Marca</dt>
        <dd className="mt-1 text-slate-900">{product.brand ?? '-'}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Categoria</dt>
        <dd className="mt-1 text-slate-900">{product.category ?? '-'}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-slate-500">Descrição</dt>
        <dd className="mt-1 text-slate-900">{product.description ?? '-'}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-slate-500">URL do produto</dt>
        <dd className="mt-1 break-all text-slate-900">{product.productUrl}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Criado em</dt>
        <dd className="mt-1 text-slate-900">{formatDate(product.createdAt)}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Atualizado em</dt>
        <dd className="mt-1 text-slate-900">
          {product.updatedAt ? formatDate(product.updatedAt) : '-'}
        </dd>
      </div>
    </dl>
  );
}
