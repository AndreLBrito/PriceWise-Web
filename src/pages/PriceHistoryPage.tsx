import { useMemo, useState } from 'react';

import {
  Card,
  EmptyState,
  ErrorMessage,
  FeedbackMessage,
  Input,
  Loading,
  PageHeader,
  Pagination,
} from '@/components/ui';
import { PriceHistoryForm } from '@/features/price-history/components/PriceHistoryForm';
import { PriceHistorySummaryCards } from '@/features/price-history/components/PriceHistorySummaryCards';
import { PriceHistoryTable } from '@/features/price-history/components/PriceHistoryTable';
import { usePriceHistories } from '@/features/price-history/hooks/usePriceHistories';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useStores } from '@/features/stores/hooks/useStores';

const pageSize = 20;

export function PriceHistoryPage() {
  const [page, setPage] = useState(1);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedStoreId, setSelectedStoreId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const productsQuery = useProducts({ page: 1, pageSize: 100, isActive: true, sortBy: 'name' });
  const storesQuery = useStores({ page: 1, pageSize: 100, isActive: true, sortBy: 'name' });
  const historiesQuery = usePriceHistories(
    {
      page,
      pageSize,
      productId: selectedProductId,
      startDate,
      endDate,
      sortBy: 'capturedAt',
      sortDirection: 'desc',
    },
    Boolean(selectedProductId),
  );

  const products = useMemo(() => productsQuery.data?.items ?? [], [productsQuery.data?.items]);
  const stores = useMemo(() => storesQuery.data?.items ?? [], [storesQuery.data?.items]);
  const storeNames = useMemo(
    () => Object.fromEntries(stores.map((store) => [store.id, store.name])),
    [stores],
  );
  const filteredHistories = selectedStoreId
    ? (historiesQuery.data?.items ?? []).filter((history) => history.storeId === selectedStoreId)
    : (historiesQuery.data?.items ?? []);

  function handleSuccess() {
    setFeedback('Preço registrado com sucesso.');
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        description="Visualize e registre históricos de preço por produto e loja."
        title="Histórico de preços"
      />

      {feedback ? <FeedbackMessage message={feedback} /> : null}

      <Card>
        <div className="mb-5">
          <h2 className="text-base font-semibold text-slate-950">Registrar novo preço</h2>
          <p className="mt-1 text-sm text-slate-600">
            Selecione produto e loja para adicionar uma nova captura de preço.
          </p>
        </div>
        <PriceHistoryForm onSuccess={handleSuccess} products={products} stores={stores} />
      </Card>

      <Card className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="history-product-filter"
            >
              Produto
            </label>
            <select
              className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              id="history-product-filter"
              onChange={(event) => {
                setSelectedProductId(event.target.value);
                setPage(1);
              }}
              value={selectedProductId}
            >
              <option value="">Selecione</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="history-store-filter"
            >
              Loja
            </label>
            <select
              className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              id="history-store-filter"
              onChange={(event) => setSelectedStoreId(event.target.value)}
              value={selectedStoreId}
            >
              <option value="">Todas</option>
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Início"
            onChange={(event) => {
              setStartDate(event.target.value);
              setPage(1);
            }}
            type="date"
            value={startDate}
          />
          <Input
            label="Fim"
            onChange={(event) => {
              setEndDate(event.target.value);
              setPage(1);
            }}
            type="date"
            value={endDate}
          />
        </div>
      </Card>

      <PriceHistorySummaryCards productId={selectedProductId || null} />

      {!selectedProductId ? (
        <EmptyState
          description="Selecione um produto para visualizar o histórico de preços."
          title="Nenhum produto selecionado"
        />
      ) : null}
      {historiesQuery.isLoading ? <Loading label="Carregando histórico..." /> : null}
      {historiesQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar o histórico de preços." />
      ) : null}
      {selectedProductId &&
      !historiesQuery.isLoading &&
      !historiesQuery.isError &&
      filteredHistories.length === 0 ? (
        <EmptyState
          description="Registre um preço ou ajuste os filtros para visualizar resultados."
          title="Nenhum histórico encontrado"
        />
      ) : null}
      {filteredHistories.length > 0 ? (
        <>
          <PriceHistoryTable histories={filteredHistories} storeNames={storeNames} />
          {historiesQuery.data ? (
            <Pagination
              hasNextPage={historiesQuery.data.hasNextPage}
              hasPreviousPage={historiesQuery.data.hasPreviousPage}
              onPageChange={setPage}
              page={historiesQuery.data.page}
              totalItems={historiesQuery.data.totalItems}
              totalPages={historiesQuery.data.totalPages}
            />
          ) : null}
        </>
      ) : null}
    </div>
  );
}
