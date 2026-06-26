import { Button, EmptyState, PageHeader } from '@/components/ui';

export function ProductsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button variant="secondary">Novo produto</Button>}
        description="Base preparada para listagem, filtros e cadastro de produtos monitorados."
        title="Produtos"
      />
      <EmptyState
        description="A integração com a API será implementada em uma próxima etapa."
        title="Nenhum produto carregado"
      />
    </div>
  );
}
