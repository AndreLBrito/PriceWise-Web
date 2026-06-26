import { Button } from '@/components/ui';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

import type { AlertNotification } from '../types/alertNotification';

type AlertNotificationsTableProps = {
  notifications: AlertNotification[];
  onView: (id: string) => void;
  productNames: Record<string, string>;
};

export function AlertNotificationsTable({
  notifications,
  onView,
  productNames,
}: AlertNotificationsTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Produto
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Preço disparado
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Preço alvo
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Disparada em
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {notifications.map((notification) => (
              <tr className="hover:bg-slate-50" key={notification.id}>
                <td className="px-4 py-4 text-sm font-medium text-slate-950">
                  {productNames[notification.productId] ?? notification.productId}
                </td>
                <td className="px-4 py-4 text-sm font-semibold text-slate-950">
                  {formatCurrency(notification.triggeredPrice)}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {formatCurrency(notification.targetPrice)}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {formatDate(notification.triggeredAt)}
                </td>
                <td className="px-4 py-4 text-right">
                  <Button onClick={() => onView(notification.id)} variant="secondary">
                    Detalhes
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
