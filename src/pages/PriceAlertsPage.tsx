import { useMemo, useState } from 'react';

import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorMessage,
  FeedbackMessage,
  Input,
  Loading,
  Modal,
  PageHeader,
  Pagination,
} from '@/components/ui';
import { PriceAlertDetails } from '@/features/price-alerts/components/PriceAlertDetails';
import { PriceAlertForm } from '@/features/price-alerts/components/PriceAlertForm';
import { PriceAlertsTable } from '@/features/price-alerts/components/PriceAlertsTable';
import { useDeletePriceAlert } from '@/features/price-alerts/hooks/useDeletePriceAlert';
import { usePriceAlerts } from '@/features/price-alerts/hooks/usePriceAlerts';
import type { PriceAlert } from '@/features/price-alerts/types/priceAlert';
import { useProducts } from '@/features/products/hooks/useProducts';

const pageSize = 20;

export function PriceAlertsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [productId, setProductId] = useState('');
  const [isActive, setIsActive] = useState('true');
  const [sortBy, setSortBy] = useState<'targetPrice' | 'createdAt' | 'updatedAt' | 'isActive'>(
    'createdAt',
  );
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [formAlert, setFormAlert] = useState<PriceAlert | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [alertToDelete, setAlertToDelete] = useState<PriceAlert | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; tone: 'success' | 'error' } | null>(
    null,
  );
  const productsQuery = useProducts({ page: 1, pageSize: 100, isActive: true, sortBy: 'name' });
  const alertsQuery = usePriceAlerts({
    page,
    pageSize,
    isActive: isActive === 'all' ? undefined : isActive === 'true',
    sortBy,
    sortDirection,
  });
  const deleteAlertMutation = useDeletePriceAlert();

  const products = useMemo(() => productsQuery.data?.items ?? [], [productsQuery.data?.items]);
  const productNames = useMemo(
    () => Object.fromEntries(products.map((product) => [product.id, product.name])),
    [products],
  );
  const alerts = alertsQuery.data?.items ?? [];
  const filteredAlerts = alerts.filter((alert) => {
    const productName = productNames[alert.productId] ?? '';
    const matchesProduct = productId ? alert.productId === productId : true;
    const matchesSearch = search
      ? productName.toLowerCase().includes(search.toLowerCase()) || alert.id.includes(search)
      : true;

    return matchesProduct && matchesSearch;
  });

  function showFeedback(message: string, tone: 'success' | 'error' = 'success') {
    setFeedback({ message, tone });
  }

  function openCreateForm() {
    setFeedback(null);
    setFormAlert(null);
    setIsFormOpen(true);
  }

  function openEditForm(alert: PriceAlert) {
    setFeedback(null);
    setFormAlert(alert);
    setIsFormOpen(true);
  }

  async function confirmDeleteAlert() {
    if (!alertToDelete) {
      return;
    }

    try {
      await deleteAlertMutation.mutateAsync(alertToDelete.id);
      showFeedback('Alerta removido com sucesso.');
      setAlertToDelete(null);
    } catch {
      showFeedback('Não foi possível remover o alerta.', 'error');
    }
  }

  function handleFormSuccess(message: string) {
    showFeedback(message);
    setIsFormOpen(false);
    setFormAlert(null);
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button onClick={openCreateForm}>Novo alerta</Button>}
        description="Gerencie alertas de preço para produtos monitorados."
        title="Alertas"
      />

      <Card className="grid gap-4 lg:grid-cols-5">
        <Input
          label="Buscar"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Produto ou ID"
          value={search}
        />
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="alert-product-filter"
          >
            Produto
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="alert-product-filter"
            onChange={(event) => setProductId(event.target.value)}
            value={productId}
          >
            <option value="">Todos</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="alert-status-filter">
            Status
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="alert-status-filter"
            onChange={(event) => {
              setIsActive(event.target.value);
              setPage(1);
            }}
            value={isActive}
          >
            <option value="true">Ativos</option>
            <option value="false">Inativos</option>
            <option value="all">Todos</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="alert-sort">
            Ordenar por
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="alert-sort"
            onChange={(event) => setSortBy(event.target.value as typeof sortBy)}
            value={sortBy}
          >
            <option value="createdAt">Criação</option>
            <option value="updatedAt">Atualização</option>
            <option value="targetPrice">Preço alvo</option>
            <option value="isActive">Status</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="alert-direction">
            Direção
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="alert-direction"
            onChange={(event) => setSortDirection(event.target.value as 'asc' | 'desc')}
            value={sortDirection}
          >
            <option value="desc">Descendente</option>
            <option value="asc">Ascendente</option>
          </select>
        </div>
      </Card>

      {feedback ? <FeedbackMessage message={feedback.message} tone={feedback.tone} /> : null}
      {alertsQuery.isLoading ? <Loading label="Carregando alertas..." /> : null}
      {alertsQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar os alertas." />
      ) : null}
      {!alertsQuery.isLoading && !alertsQuery.isError && filteredAlerts.length === 0 ? (
        <EmptyState
          description="Crie o primeiro alerta ou ajuste os filtros para visualizar resultados."
          title="Nenhum alerta encontrado"
        />
      ) : null}
      {filteredAlerts.length > 0 ? (
        <>
          <PriceAlertsTable
            alerts={filteredAlerts}
            onDelete={setAlertToDelete}
            onEdit={openEditForm}
            onView={setSelectedAlertId}
            productNames={productNames}
          />
          {alertsQuery.data ? (
            <Pagination
              hasNextPage={alertsQuery.data.hasNextPage}
              hasPreviousPage={alertsQuery.data.hasPreviousPage}
              onPageChange={setPage}
              page={alertsQuery.data.page}
              totalItems={alertsQuery.data.totalItems}
              totalPages={alertsQuery.data.totalPages}
            />
          ) : null}
        </>
      ) : null}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={formAlert ? 'Editar alerta' : 'Cadastrar alerta'}
      >
        <PriceAlertForm alert={formAlert} onSuccess={handleFormSuccess} products={products} />
      </Modal>

      <Modal
        isOpen={Boolean(selectedAlertId)}
        onClose={() => setSelectedAlertId(null)}
        title="Detalhes do alerta"
      >
        {selectedAlertId ? (
          <PriceAlertDetails alertId={selectedAlertId} productNames={productNames} />
        ) : null}
      </Modal>

      <ConfirmDialog
        confirmLabel="Remover alerta"
        description="Esta ação removerá o alerta da listagem ativa."
        isOpen={Boolean(alertToDelete)}
        isPending={deleteAlertMutation.isPending}
        onClose={() => setAlertToDelete(null)}
        onConfirm={() => void confirmDeleteAlert()}
        title="Remover alerta"
      />
    </div>
  );
}
