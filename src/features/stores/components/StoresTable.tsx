import { Button } from '@/components/ui';
import { formatDate } from '@/utils/formatDate';

import type { Store } from '../types/store';

type StoresTableProps = {
  onDelete: (store: Store) => void;
  onEdit: (store: Store) => void;
  onView: (id: string) => void;
  stores: Store[];
};

export function StoresTable({ onDelete, onEdit, onView, stores }: StoresTableProps) {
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
                URL base
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Criada em
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {stores.map((store) => (
              <tr className="hover:bg-slate-50" key={store.id}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    {store.logoUrl ? (
                      <img
                        alt=""
                        className="size-10 rounded-md border border-slate-200 object-cover"
                        src={store.logoUrl}
                      />
                    ) : (
                      <div className="flex size-10 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-500">
                        LJ
                      </div>
                    )}
                    <button
                      className="text-left font-medium text-slate-950 hover:text-brand-700"
                      onClick={() => onView(store.id)}
                      type="button"
                    >
                      {store.name}
                    </button>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{store.baseUrl}</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                    {store.isActive ? 'Ativa' : 'Inativa'}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{formatDate(store.createdAt)}</td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => onView(store.id)} variant="ghost">
                      Detalhes
                    </Button>
                    <Button onClick={() => onEdit(store)} variant="secondary">
                      Editar
                    </Button>
                    <Button onClick={() => onDelete(store)} variant="ghost">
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
