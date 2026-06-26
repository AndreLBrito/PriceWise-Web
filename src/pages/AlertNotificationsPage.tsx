import { useMemo, useState } from 'react';

import {
  Card,
  EmptyState,
  ErrorMessage,
  Input,
  Loading,
  Modal,
  PageHeader,
  Pagination,
  StatCard,
} from '@/components/ui';
import { AlertNotificationDetails } from '@/features/alert-notifications/components/AlertNotificationDetails';
import { AlertNotificationsTable } from '@/features/alert-notifications/components/AlertNotificationsTable';
import { useAlertNotifications } from '@/features/alert-notifications/hooks/useAlertNotifications';
import { useDashboardAlertsSummary } from '@/features/dashboard/hooks/useDashboardAlertsSummary';
import { useProducts } from '@/features/products/hooks/useProducts';

const pageSize = 20;

export function AlertNotificationsPage() {
  const [page, setPage] = useState(1);
  const [productId, setProductId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedNotificationId, setSelectedNotificationId] = useState<string | null>(null);
  const productsQuery = useProducts({ page: 1, pageSize: 100, isActive: true, sortBy: 'name' });
  const summaryQuery = useDashboardAlertsSummary();
  const notificationsQuery = useAlertNotifications({
    page,
    pageSize,
    startDate,
    endDate,
    sortBy: 'triggeredAt',
    sortDirection,
  });

  const products = useMemo(() => productsQuery.data?.items ?? [], [productsQuery.data?.items]);
  const productNames = useMemo(
    () => Object.fromEntries(products.map((product) => [product.id, product.name])),
    [products],
  );
  const notifications = notificationsQuery.data?.items ?? [];
  const filteredNotifications = productId
    ? notifications.filter((notification) => notification.productId === productId)
    : notifications;

  return (
    <div className="space-y-6">
      <PageHeader
        description="Visualize notificações disparadas pelos alertas de preço."
        title="Notificações"
      />

      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Total de notificações"
          tone="blue"
          value={String(summaryQuery.data?.totalNotifications ?? 0)}
        />
        <StatCard
          label="Últimos 7 dias"
          tone="emerald"
          value={String(summaryQuery.data?.notificationsLastSevenDays ?? 0)}
        />
        <StatCard
          label="Últimos 30 dias"
          tone="amber"
          value={String(summaryQuery.data?.notificationsLastThirtyDays ?? 0)}
        />
      </section>

      <Card className="grid gap-4 lg:grid-cols-4">
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="notification-product"
          >
            Produto
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="notification-product"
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
        <Input
          label="Início"
          onChange={(event) => setStartDate(event.target.value)}
          type="date"
          value={startDate}
        />
        <Input
          label="Fim"
          onChange={(event) => setEndDate(event.target.value)}
          type="date"
          value={endDate}
        />
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="notification-direction"
          >
            Ordenação
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="notification-direction"
            onChange={(event) => setSortDirection(event.target.value as 'asc' | 'desc')}
            value={sortDirection}
          >
            <option value="desc">Mais recentes</option>
            <option value="asc">Mais antigas</option>
          </select>
        </div>
      </Card>

      {notificationsQuery.isLoading ? <Loading label="Carregando notificações..." /> : null}
      {notificationsQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar as notificações." />
      ) : null}
      {!notificationsQuery.isLoading &&
      !notificationsQuery.isError &&
      filteredNotifications.length === 0 ? (
        <EmptyState
          description="Nenhuma notificação foi disparada para os filtros selecionados."
          title="Nenhuma notificação encontrada"
        />
      ) : null}
      {filteredNotifications.length > 0 ? (
        <>
          <AlertNotificationsTable
            notifications={filteredNotifications}
            onView={setSelectedNotificationId}
            productNames={productNames}
          />
          {notificationsQuery.data ? (
            <Pagination
              hasNextPage={notificationsQuery.data.hasNextPage}
              hasPreviousPage={notificationsQuery.data.hasPreviousPage}
              onPageChange={setPage}
              page={notificationsQuery.data.page}
              totalItems={notificationsQuery.data.totalItems}
              totalPages={notificationsQuery.data.totalPages}
            />
          ) : null}
        </>
      ) : null}

      <Modal
        isOpen={Boolean(selectedNotificationId)}
        onClose={() => setSelectedNotificationId(null)}
        title="Detalhes da notificação"
      >
        {selectedNotificationId ? (
          <AlertNotificationDetails
            notificationId={selectedNotificationId}
            productNames={productNames}
          />
        ) : null}
      </Modal>
    </div>
  );
}
