import { useMemo, useState } from 'react';
import { BellRing, Boxes, CircleDollarSign, ShieldAlert } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Card, EmptyState, ErrorMessage, Loading, PageHeader, StatCard } from '@/components/ui';
import { useAlertNotifications } from '@/features/alert-notifications/hooks/useAlertNotifications';
import { useDashboardAlertsSummary } from '@/features/dashboard/hooks/useDashboardAlertsSummary';
import { useDashboardSummary } from '@/features/dashboard/hooks/useDashboardSummary';
import { usePriceHistories } from '@/features/price-history/hooks/usePriceHistories';
import { useProducts } from '@/features/products/hooks/useProducts';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

function formatOptionalCurrency(value: number | null) {
  return value === null ? 'Sem dados' : formatCurrency(value);
}

function formatOptionalDate(value: string | null) {
  return value === null ? 'Sem registro' : formatDate(value);
}

export function DashboardPage() {
  const [selectedProductId, setSelectedProductId] = useState('');
  const summaryQuery = useDashboardSummary();
  const alertsSummaryQuery = useDashboardAlertsSummary();
  const productsQuery = useProducts({ page: 1, pageSize: 10, isActive: true, sortBy: 'createdAt' });
  const notificationsQuery = useAlertNotifications({
    page: 1,
    pageSize: 5,
    sortBy: 'triggeredAt',
    sortDirection: 'desc',
  });
  const selectedProductForChart = selectedProductId || productsQuery.data?.items[0]?.id || '';
  const priceHistoryQuery = usePriceHistories(
    {
      page: 1,
      pageSize: 20,
      productId: selectedProductForChart,
      sortBy: 'capturedAt',
      sortDirection: 'asc',
    },
    Boolean(selectedProductForChart),
  );

  const isLoading = summaryQuery.isLoading || alertsSummaryQuery.isLoading;
  const isError = summaryQuery.isError || alertsSummaryQuery.isError;
  const summary = summaryQuery.data;
  const alertsSummary = alertsSummaryQuery.data;
  const hasNoData =
    summary &&
    alertsSummary &&
    summary.totalProducts === 0 &&
    summary.totalStores === 0 &&
    summary.totalPriceHistories === 0 &&
    alertsSummary.totalAlerts === 0;
  const priceEvolutionData = useMemo(
    () =>
      (priceHistoryQuery.data?.items ?? []).map((history) => ({
        date: new Date(history.capturedAt).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
        }),
        price: history.price,
      })),
    [priceHistoryQuery.data?.items],
  );
  const monitoredProductsData = useMemo(
    () =>
      (productsQuery.data?.items ?? []).map((product) => ({
        name: product.name.length > 18 ? `${product.name.slice(0, 18)}...` : product.name,
        value: 1,
      })),
    [productsQuery.data?.items],
  );

  return (
    <div className="space-y-8">
      <PageHeader
        description="Resumo dos produtos monitorados, variações encontradas e alertas enviados."
        title="Dashboard"
      />

      {isLoading ? <Loading label="Carregando indicadores..." /> : null}

      {isError ? (
        <ErrorMessage message="Não foi possível carregar o dashboard. Verifique sua sessão e tente novamente." />
      ) : null}

      {!isLoading && !isError && hasNoData ? (
        <EmptyState
          description="Cadastre produtos, lojas e alertas para visualizar os indicadores."
          title="Ainda não há dados para exibir"
        />
      ) : null}

      {!isLoading && !isError && summary && alertsSummary && !hasNoData ? (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Boxes}
              label="Produtos monitorados"
              tone="blue"
              trend={`${summary.activeProducts} ativos`}
              value={String(summary.totalProducts)}
            />
            <StatCard
              icon={ShieldAlert}
              label="Alertas ativos"
              tone="emerald"
              trend={`${alertsSummary.totalAlerts} no total`}
              value={String(alertsSummary.activeAlerts)}
            />
            <StatCard
              icon={CircleDollarSign}
              label="Menor preço encontrado"
              tone="violet"
              trend="histórico"
              value={formatOptionalCurrency(summary.lowestPriceRegistered)}
            />
            <StatCard
              icon={BellRing}
              label="Notificações disparadas"
              tone="amber"
              trend="total"
              value={String(alertsSummary.totalNotifications)}
            />
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
            <Card className="p-0">
              <div className="border-b border-slate-200 px-6 py-5">
                <h2 className="text-base font-semibold text-slate-950">Resumo de preços</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Indicadores consolidados pela PriceWise API.
                </p>
              </div>
              <dl className="grid gap-4 p-6 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Preço médio</dt>
                  <dd className="mt-2 text-lg font-semibold text-slate-950">
                    {formatOptionalCurrency(summary.averagePriceRegistered)}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Maior preço</dt>
                  <dd className="mt-2 text-lg font-semibold text-slate-950">
                    {formatOptionalCurrency(summary.highestPriceRegistered)}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Históricos registrados</dt>
                  <dd className="mt-2 text-lg font-semibold text-slate-950">
                    {summary.totalPriceHistories}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Último preço capturado</dt>
                  <dd className="mt-2 text-lg font-semibold text-slate-950">
                    {formatOptionalDate(summary.lastPriceCapturedAt)}
                  </dd>
                </div>
              </dl>
            </Card>

            <Card className="p-0">
              <div className="border-b border-slate-200 px-6 py-5">
                <h2 className="text-base font-semibold text-slate-950">Resumo de alertas</h2>
                <p className="mt-1 text-sm text-slate-600">Status das regras e notificações.</p>
              </div>
              <dl className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Alertas inativos</dt>
                  <dd className="font-semibold text-slate-950">{alertsSummary.inactiveAlerts}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Últimos 7 dias</dt>
                  <dd className="font-semibold text-slate-950">
                    {alertsSummary.notificationsLastSevenDays}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Últimos 30 dias</dt>
                  <dd className="font-semibold text-slate-950">
                    {alertsSummary.notificationsLastThirtyDays}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <dt className="text-sm font-medium text-slate-600">Última notificação</dt>
                  <dd className="mt-2 font-semibold text-slate-950">
                    {formatOptionalDate(alertsSummary.lastNotificationAt)}
                  </dd>
                </div>
              </dl>
            </Card>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
            <Card className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-950">Evolução do preço</h2>
                  <p className="mt-1 text-sm text-slate-600">Histórico do produto selecionado.</p>
                </div>
                <select
                  className="min-h-10 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
                  onChange={(event) => setSelectedProductId(event.target.value)}
                  value={selectedProductForChart}
                >
                  {(productsQuery.data?.items ?? []).map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="h-72">
                {priceEvolutionData.length > 0 ? (
                  <ResponsiveContainer height="100%" width="100%">
                    <AreaChart data={priceEvolutionData}>
                      <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Area
                        dataKey="price"
                        fill="#dbeafe"
                        fillOpacity={0.7}
                        stroke="#2563eb"
                        strokeWidth={2.5}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState
                    description="Registre históricos de preço para visualizar a evolução."
                    title="Sem dados para o gráfico"
                  />
                )}
              </div>
            </Card>

            <Card className="space-y-4">
              <div>
                <h2 className="text-base font-semibold text-slate-950">
                  Produtos mais monitorados
                </h2>
                <p className="mt-1 text-sm text-slate-600">Amostra dos produtos ativos recentes.</p>
              </div>
              <div className="h-72">
                {monitoredProductsData.length > 0 ? (
                  <ResponsiveContainer height="100%" width="100%">
                    <BarChart data={monitoredProductsData}>
                      <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
                      <XAxis dataKey="name" hide />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState
                    description="Cadastre produtos para visualizar o ranking."
                    title="Sem produtos"
                  />
                )}
              </div>
            </Card>
          </section>

          <Card className="p-0">
            <div className="border-b border-slate-200 px-6 py-5">
              <h2 className="text-base font-semibold text-slate-950">Últimos alertas disparados</h2>
              <p className="mt-1 text-sm text-slate-600">Notificações reais retornadas pela API.</p>
            </div>
            <div className="divide-y divide-slate-100">
              {(notificationsQuery.data?.items ?? []).map((notification) => (
                <div className="grid gap-2 px-6 py-4 sm:grid-cols-[1fr_auto]" key={notification.id}>
                  <div>
                    <p className="font-medium text-slate-950">Alerta disparado</p>
                    <p className="mt-1 text-sm text-slate-600">
                      Preço {formatCurrency(notification.triggeredPrice)} para alvo{' '}
                      {formatCurrency(notification.targetPrice)}
                    </p>
                  </div>
                  <p className="text-sm text-slate-500">{formatDate(notification.triggeredAt)}</p>
                </div>
              ))}
              {!notificationsQuery.isLoading &&
              (notificationsQuery.data?.items ?? []).length === 0 ? (
                <div className="p-6">
                  <EmptyState
                    description="Nenhuma notificação foi disparada ainda."
                    title="Sem alertas recentes"
                  />
                </div>
              ) : null}
            </div>
          </Card>
        </>
      ) : null}
    </div>
  );
}
