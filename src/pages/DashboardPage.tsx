import { Card, PageHeader } from '@/components/ui';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Visão geral preparada para os indicadores principais do PriceWise."
        title="Dashboard"
      />
      <Card>
        <p className="text-sm text-slate-600">
          Os indicadores serão adicionados nas próximas etapas.
        </p>
      </Card>
    </div>
  );
}
