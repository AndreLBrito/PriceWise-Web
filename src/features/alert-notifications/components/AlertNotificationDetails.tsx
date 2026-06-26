import { ErrorMessage, Loading } from '@/components/ui';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

import { useAlertNotification } from '../hooks/useAlertNotification';

type AlertNotificationDetailsProps = {
  notificationId: string;
  productNames: Record<string, string>;
};

export function AlertNotificationDetails({
  notificationId,
  productNames,
}: AlertNotificationDetailsProps) {
  const notificationQuery = useAlertNotification(notificationId);
  const notification = notificationQuery.data;

  if (notificationQuery.isLoading) {
    return <Loading label="Carregando notificação..." />;
  }

  if (notificationQuery.isError || !notification) {
    return <ErrorMessage message="Não foi possível carregar os detalhes da notificação." />;
  }

  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="text-sm font-medium text-slate-500">Produto</dt>
        <dd className="mt-1 font-semibold text-slate-950">
          {productNames[notification.productId] ?? notification.productId}
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Disparada em</dt>
        <dd className="mt-1 text-slate-900">{formatDate(notification.triggeredAt)}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Preço disparado</dt>
        <dd className="mt-1 font-semibold text-slate-950">
          {formatCurrency(notification.triggeredPrice)}
        </dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Preço alvo</dt>
        <dd className="mt-1 text-slate-900">{formatCurrency(notification.targetPrice)}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-slate-500">ID do alerta</dt>
        <dd className="mt-1 break-all text-slate-900">{notification.priceAlertId}</dd>
      </div>
    </dl>
  );
}
