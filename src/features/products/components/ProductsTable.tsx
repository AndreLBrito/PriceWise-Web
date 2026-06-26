import { Button } from '@/components/ui';
import { formatDate } from '@/utils/formatDate';

import type { Product } from '../types/product';

type ProductsTableProps = {
  onDelete: (product: Product) => void;
  onEdit: (product: Product) => void;
  onView: (id: string) => void;
  products: Product[];
};

export function ProductsTable({ onDelete, onEdit, onView, products }: ProductsTableProps) {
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
                Marca
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Categoria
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
            {products.map((product) => (
              <tr className="hover:bg-slate-50" key={product.id}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    {product.imageUrl ? (
                      <img
                        alt=""
                        className="size-10 rounded-md border border-slate-200 object-cover"
                        src={product.imageUrl}
                      />
                    ) : (
                      <div className="flex size-10 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-500">
                        PW
                      </div>
                    )}
                    <div>
                      <button
                        className="text-left font-medium text-slate-950 hover:text-brand-700"
                        onClick={() => onView(product.id)}
                        type="button"
                      >
                        {product.name}
                      </button>
                      {product.description ? (
                        <p className="mt-1 max-w-md truncate text-sm text-slate-500">
                          {product.description}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{product.brand ?? '-'}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{product.category ?? '-'}</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                    {product.isActive ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {formatDate(product.createdAt)}
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => onView(product.id)} variant="ghost">
                      Detalhes
                    </Button>
                    <Button onClick={() => onEdit(product)} variant="secondary">
                      Editar
                    </Button>
                    <Button onClick={() => onDelete(product)} variant="ghost">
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
