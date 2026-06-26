import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

import type { PriceHistory } from '../types/priceHistory';

type PriceHistoryTableProps = {
  histories: PriceHistory[];
  storeNames: Record<string, string>;
};

export function PriceHistoryTable({ histories, storeNames }: PriceHistoryTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Loja
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Preço
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Moeda
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Capturado em
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Origem
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {histories.map((history) => (
              <tr className="hover:bg-slate-50" key={history.id}>
                <td className="px-4 py-4 text-sm text-slate-700">
                  {storeNames[history.storeId] ?? history.storeId}
                </td>
                <td className="px-4 py-4 font-semibold text-slate-950">
                  {formatCurrency(history.price, history.currency)}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{history.currency}</td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {formatDate(history.capturedAt)}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {history.sourceUrl ? (
                    <a
                      className="text-brand-700 hover:underline"
                      href={history.sourceUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Abrir
                    </a>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
