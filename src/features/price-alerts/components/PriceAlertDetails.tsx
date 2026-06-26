import { ErrorMessage, Loading } from '@/components/ui';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

import { usePriceAlert } from '../hooks/usePriceAlert';

type PriceAlertDetailsProps = {
  alertId: string;
  productNames: Record<string, string>;
};

export function PriceAlertDetails({ alertId, productNames }: PriceAlertDetailsProps) {
  const alertQuery = usePriceAlert(alertId);
  const alert = alertQuery.data;

  if (alertQuery.isLoading) {
    return <Loading label="Carregando alerta..." />;
  }

  if (alertQuery.isError || !alert) {
    return <ErrorMessage message="Não foi possível carregar os detalhes do alerta." />;
  }

  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="text-sm font-medium text-slate-500">Produto</dt>
        <dd className="mt-1 font-semibold text-slate-950">
          {productNames[alert.productId] ?? alert.productId}
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Preço alvo</dt>
        <dd className="mt-1 font-semibold text-slate-950">{formatCurrency(alert.targetPrice)}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Status</dt>
        <dd className="mt-1 text-slate-900">{alert.isActive ? 'Ativo' : 'Inativo'}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Criado em</dt>
        <dd className="mt-1 text-slate-900">{formatDate(alert.createdAt)}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Atualizado em</dt>
        <dd className="mt-1 text-slate-900">
          {alert.updatedAt ? formatDate(alert.updatedAt) : '-'}
        </dd>
      </div>
    </dl>
  );
}
