import { Button } from '@/components/ui';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

import type { PriceAlert } from '../types/priceAlert';

type PriceAlertsTableProps = {
  alerts: PriceAlert[];
  onDelete: (alert: PriceAlert) => void;
  onEdit: (alert: PriceAlert) => void;
  onView: (id: string) => void;
  productNames: Record<string, string>;
};

export function PriceAlertsTable({
  alerts,
  onDelete,
  onEdit,
  onView,
  productNames,
}: PriceAlertsTableProps) {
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
                Preço alvo
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Criado em
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {alerts.map((alert) => (
              <tr className="hover:bg-slate-50" key={alert.id}>
                <td className="px-4 py-4 text-sm font-medium text-slate-950">
                  {productNames[alert.productId] ?? alert.productId}
                </td>
                <td className="px-4 py-4 text-sm font-semibold text-slate-950">
                  {formatCurrency(alert.targetPrice)}
                </td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                    {alert.isActive ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{formatDate(alert.createdAt)}</td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => onView(alert.id)} variant="ghost">
                      Detalhes
                    </Button>
                    <Button onClick={() => onEdit(alert)} variant="secondary">
                      Editar
                    </Button>
                    <Button onClick={() => onDelete(alert)} variant="ghost">
                      Remover
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
