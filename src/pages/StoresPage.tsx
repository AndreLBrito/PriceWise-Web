import { Button, EmptyState, PageHeader } from '@/components/ui';

export function StoresPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button variant="secondary">Nova loja</Button>}
        description="Área preparada para gerenciar lojas monitoradas e origem dos preços."
        title="Lojas"
      />
      <EmptyState
        description="Os dados das lojas serão conectados à PriceWise API futuramente."
        title="Nenhuma loja carregada"
      />
    </div>
  );
}
