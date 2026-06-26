import { Button } from '@/components/ui';
import type { PaginatedResponse } from '@/types/api';

type ProductsPaginationProps = {
  pageData: Pick<
    PaginatedResponse<unknown>,
    'hasNextPage' | 'hasPreviousPage' | 'page' | 'totalItems' | 'totalPages'
  >;
  onPageChange: (page: number) => void;
};

export function ProductsPagination({ onPageChange, pageData }: ProductsPaginationProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600">
        Página {pageData.page} de {pageData.totalPages || 1} · {pageData.totalItems} produtos
      </p>
      <div className="flex gap-2">
        <Button
          disabled={!pageData.hasPreviousPage}
          onClick={() => onPageChange(pageData.page - 1)}
          variant="secondary"
        >
          Anterior
        </Button>
        <Button
          disabled={!pageData.hasNextPage}
          onClick={() => onPageChange(pageData.page + 1)}
          variant="secondary"
        >
          Próxima
        </Button>
      </div>
    </div>
  );
}
