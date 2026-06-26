import { Button } from './Button';

type PaginationProps = {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
  page: number;
  totalItems: number;
  totalPages: number;
};

export function Pagination({
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  page,
  totalItems,
  totalPages,
}: PaginationProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600">
        Página {page} de {totalPages || 1} · {totalItems} registros
      </p>
      <div className="flex gap-2">
        <Button
          disabled={!hasPreviousPage}
          onClick={() => onPageChange(page - 1)}
          variant="secondary"
        >
          Anterior
        </Button>
        <Button disabled={!hasNextPage} onClick={() => onPageChange(page + 1)} variant="secondary">
          Próxima
        </Button>
      </div>
    </div>
  );
}
