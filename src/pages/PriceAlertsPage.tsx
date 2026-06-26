import { Button, EmptyState, PageHeader } from '@/components/ui';

export function PriceAlertsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button variant="secondary">Novo alerta</Button>}
        description="Área preparada para acompanhar metas, variações e notificações de preço."
        title="Alertas"
      />
      <EmptyState
        description="As regras de alerta serão criadas após a definição dos fluxos da API."
        title="Nenhum alerta configurado"
      />
    </div>
  );
}
