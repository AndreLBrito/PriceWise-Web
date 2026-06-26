import { Button, Card, ErrorMessage, Loading, PageHeader, StatCard } from '@/components/ui';
import { useToast } from '@/components/ui/useToast';
import { usePriceCheckStatus, useRunPriceCheck } from '@/features/admin/hooks/useAdminQueries';
import { formatDate } from '@/utils/formatDate';

export function PriceCheckPage() {
  const { showToast } = useToast();
  const statusQuery = usePriceCheckStatus();
  const runMutation = useRunPriceCheck();

  async function handleRunPriceCheck() {
    try {
      await runMutation.mutateAsync();
      showToast('Price Check executado com sucesso.');
    } catch {
      showToast('Não foi possível executar o Price Check.', 'error');
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <Button isLoading={runMutation.isPending} onClick={() => void handleRunPriceCheck()}>
            Executar agora
          </Button>
        }
        description="Execute manualmente a rotina simulada de consulta de preços."
        title="Price Check"
      />
      {statusQuery.isLoading ? <Loading label="Carregando status..." /> : null}
      {statusQuery.isError ? <ErrorMessage message="Não foi possível carregar o status." /> : null}
      {statusQuery.data ? (
        <section className="grid gap-4 md:grid-cols-3">
          <StatCard label="Status" value={statusQuery.data.enabled ? 'Ativo' : 'Inativo'} />
          <StatCard label="Intervalo" value={`${statusQuery.data.intervalInMinutes} min`} />
          <StatCard
            label="Máximo por execução"
            value={String(statusQuery.data.maxProductsPerExecution)}
          />
        </section>
      ) : null}
      {runMutation.data ? (
        <Card>
          <h2 className="text-base font-semibold text-slate-950">Última execução manual</h2>
          <p className="mt-2 text-sm text-slate-600">{runMutation.data.message}</p>
          <dl className="mt-4 grid gap-4 sm:grid-cols-4">
            <div>
              <dt className="text-sm text-slate-500">Produtos</dt>
              <dd className="font-semibold">{runMutation.data.productsChecked}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Históricos</dt>
              <dd className="font-semibold">{runMutation.data.historiesCreated}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Falhas</dt>
              <dd className="font-semibold">{runMutation.data.productsFailed}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500">Executado em</dt>
              <dd className="font-semibold">{formatDate(runMutation.data.executedAt)}</dd>
            </div>
          </dl>
        </Card>
      ) : null}
    </div>
  );
}
