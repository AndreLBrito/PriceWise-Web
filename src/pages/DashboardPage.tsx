import { Card, EmptyState, ErrorMessage, Loading, PageHeader, StatCard } from '@/components/ui';
import { useDashboardAlertsSummary } from '@/features/dashboard/hooks/useDashboardAlertsSummary';
import { useDashboardSummary } from '@/features/dashboard/hooks/useDashboardSummary';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';

function formatOptionalCurrency(value: number | null) {
  return value === null ? 'Sem dados' : formatCurrency(value);
}

function formatOptionalDate(value: string | null) {
  return value === null ? 'Sem registro' : formatDate(value);
}

export function DashboardPage() {
  const summaryQuery = useDashboardSummary();
  const alertsSummaryQuery = useDashboardAlertsSummary();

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
              label="Produtos monitorados"
              tone="emerald"
              trend={`${summary.activeProducts} ativos`}
              value={String(summary.totalProducts)}
            />
            <StatCard
              label="Alertas ativos"
              tone="blue"
              trend={`${alertsSummary.totalAlerts} no total`}
              value={String(alertsSummary.activeAlerts)}
            />
            <StatCard
              label="Menor preço encontrado"
              tone="amber"
              trend="histórico"
              value={formatOptionalCurrency(summary.lowestPriceRegistered)}
            />
            <StatCard
              label="Notificações disparadas"
              tone="slate"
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
        </>
      ) : null}
    </div>
  );
}
