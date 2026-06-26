import { EmptyState, PageHeader } from '@/components/ui';

export function StoresPage() {
  return (
    <div className="space-y-6">
      <PageHeader description="Área preparada para gerenciar lojas monitoradas." title="Lojas" />
      <EmptyState
        description="Os dados das lojas serão conectados à PriceWise API futuramente."
        title="Nenhuma loja carregada"
      />
    </div>
  );
}
