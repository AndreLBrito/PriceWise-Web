import { EmptyState, PageHeader } from '@/components/ui';

export function PriceAlertsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Área preparada para acompanhamento de alertas de variação de preço."
        title="Alertas de preço"
      />
      <EmptyState
        description="As regras de alerta serão criadas após a definição dos fluxos da API."
        title="Nenhum alerta configurado"
      />
    </div>
  );
}
