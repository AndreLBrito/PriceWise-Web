import { useState } from 'react';

import { Button, Card, EmptyState, ErrorMessage, Loading, PageHeader } from '@/components/ui';
import { ProductForm } from '@/features/products/components/ProductForm';
import { ProductsPagination } from '@/features/products/components/ProductsPagination';
import { ProductsTable } from '@/features/products/components/ProductsTable';
import { useProducts } from '@/features/products/hooks/useProducts';

const pageSize = 20;

export function ProductsPage() {
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const productsQuery = useProducts({ page, pageSize });

  const products = productsQuery.data?.items ?? [];
  const hasProducts = products.length > 0;

  function handleProductCreated() {
    setSuccessMessage('Produto criado com sucesso.');
    setIsFormOpen(false);
    setPage(1);
  }

  function handleToggleForm() {
    setSuccessMessage(null);
    setIsFormOpen((currentValue) => !currentValue);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <Button onClick={handleToggleForm} variant={isFormOpen ? 'secondary' : 'primary'}>
            {isFormOpen ? 'Fechar formulário' : 'Novo produto'}
          </Button>
        }
        description="Gerencie os produtos monitorados pela PriceWise API."
        title="Produtos"
      />

      {isFormOpen ? (
        <Card>
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-950">Cadastrar produto</h2>
            <p className="mt-1 text-sm text-slate-600">
              Informe os dados básicos para iniciar o monitoramento.
            </p>
          </div>
          <ProductForm onSuccess={handleProductCreated} />
        </Card>
      ) : null}

      {successMessage ? (
        <div className="rounded-md border border-brand-100 bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
          {successMessage}
        </div>
      ) : null}

      {productsQuery.isLoading ? <Loading label="Carregando produtos..." /> : null}

      {productsQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar os produtos. Tente novamente em instantes." />
      ) : null}

      {!productsQuery.isLoading && !productsQuery.isError && !hasProducts ? (
        <EmptyState
          description="Crie o primeiro produto para começar a acompanhar preços."
          title="Nenhum produto cadastrado"
        />
      ) : null}

      {!productsQuery.isLoading && !productsQuery.isError && hasProducts ? (
        <>
          <ProductsTable products={products} />
          {productsQuery.data ? (
            <ProductsPagination pageData={productsQuery.data} onPageChange={setPage} />
          ) : null}
        </>
      ) : null}
    </div>
  );
}
