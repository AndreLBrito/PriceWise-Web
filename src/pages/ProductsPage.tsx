import { EmptyState, PageHeader } from '@/components/ui';

export function ProductsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Base preparada para listagem, filtros e cadastro de produtos."
        title="Produtos"
      />
      <EmptyState
        description="A integração com a API será implementada em uma próxima etapa."
        title="Nenhum produto carregado"
      />
    </div>
  );
}
