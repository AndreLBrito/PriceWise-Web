import { useState } from 'react';

import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorMessage,
  FeedbackMessage,
  Input,
  Loading,
  Modal,
  PageHeader,
  Pagination,
} from '@/components/ui';
import { ProductDetails } from '@/features/products/components/ProductDetails';
import { ProductForm } from '@/features/products/components/ProductForm';
import { ProductsTable } from '@/features/products/components/ProductsTable';
import { useDeleteProduct } from '@/features/products/hooks/useDeleteProduct';
import { useProducts } from '@/features/products/hooks/useProducts';
import type { Product, ProductSortField, SortDirection } from '@/features/products/types/product';

const pageSize = 20;

export function ProductsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [idSearch, setIdSearch] = useState('');
  const [isActive, setIsActive] = useState<string>('true');
  const [sortBy, setSortBy] = useState<ProductSortField>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [formProduct, setFormProduct] = useState<Product | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; tone: 'success' | 'error' } | null>(
    null,
  );
  const productsQuery = useProducts({
    page,
    pageSize,
    search,
    isActive: isActive === 'all' ? undefined : isActive === 'true',
    sortBy,
    sortDirection,
  });
  const deleteProductMutation = useDeleteProduct();

  const products = productsQuery.data?.items ?? [];
  const hasProducts = products.length > 0;

  function showFeedback(message: string, tone: 'success' | 'error' = 'success') {
    setFeedback({ message, tone });
  }

  function resetPage() {
    setPage(1);
  }

  function openCreateForm() {
    setFeedback(null);
    setFormProduct(null);
    setIsFormOpen(true);
  }

  function openEditForm(product: Product) {
    setFeedback(null);
    setFormProduct(product);
    setIsFormOpen(true);
  }

  async function confirmDeleteProduct() {
    if (!productToDelete) {
      return;
    }

    try {
      await deleteProductMutation.mutateAsync(productToDelete.id);
      showFeedback('Produto removido com sucesso.');
      setProductToDelete(null);
    } catch {
      showFeedback('Não foi possível remover o produto.', 'error');
    }
  }

  function handleFormSuccess(message: string) {
    showFeedback(message);
    setIsFormOpen(false);
    setFormProduct(null);
    setPage(1);
  }

  function handleFindById() {
    const trimmedId = idSearch.trim();

    if (trimmedId) {
      setSelectedProductId(trimmedId);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button onClick={openCreateForm}>Novo produto</Button>}
        description="Gerencie os produtos monitorados pela PriceWise API."
        title="Produtos"
      />

      <Card className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Input
            label="Buscar"
            onChange={(event) => {
              setSearch(event.target.value);
              resetPage();
            }}
            placeholder="Nome, marca, categoria ou URL"
            value={search}
          />
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700" htmlFor="products-status">
              Status
            </label>
            <select
              className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              id="products-status"
              onChange={(event) => {
                setIsActive(event.target.value);
                resetPage();
              }}
              value={isActive}
            >
              <option value="true">Ativos</option>
              <option value="false">Inativos</option>
              <option value="all">Todos</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700" htmlFor="products-sort">
              Ordenar por
            </label>
            <select
              className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              id="products-sort"
              onChange={(event) => {
                setSortBy(event.target.value as ProductSortField);
                resetPage();
              }}
              value={sortBy}
            >
              <option value="createdAt">Criação</option>
              <option value="updatedAt">Atualização</option>
              <option value="name">Nome</option>
              <option value="brand">Marca</option>
              <option value="category">Categoria</option>
              <option value="isActive">Status</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="products-direction"
            >
              Direção
            </label>
            <select
              className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
              id="products-direction"
              onChange={(event) => {
                setSortDirection(event.target.value as SortDirection);
                resetPage();
              }}
              value={sortDirection}
            >
              <option value="desc">Descendente</option>
              <option value="asc">Ascendente</option>
            </select>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <Input
            label="Buscar por ID"
            onChange={(event) => setIdSearch(event.target.value)}
            placeholder="Cole o ID do produto"
            value={idSearch}
          />
          <div className="flex items-end">
            <Button className="w-full sm:w-auto" onClick={handleFindById} variant="secondary">
              Ver detalhes
            </Button>
          </div>
        </div>
      </Card>

      {feedback ? <FeedbackMessage message={feedback.message} tone={feedback.tone} /> : null}

      {productsQuery.isLoading ? <Loading label="Carregando produtos..." /> : null}
      {productsQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar os produtos. Tente novamente em instantes." />
      ) : null}
      {!productsQuery.isLoading && !productsQuery.isError && !hasProducts ? (
        <EmptyState
          description="Crie o primeiro produto ou ajuste os filtros para visualizar resultados."
          title="Nenhum produto encontrado"
        />
      ) : null}
      {!productsQuery.isLoading && !productsQuery.isError && hasProducts ? (
        <>
          <ProductsTable
            onDelete={setProductToDelete}
            onEdit={openEditForm}
            onView={setSelectedProductId}
            products={products}
          />
          {productsQuery.data ? (
            <Pagination
              hasNextPage={productsQuery.data.hasNextPage}
              hasPreviousPage={productsQuery.data.hasPreviousPage}
              onPageChange={setPage}
              page={productsQuery.data.page}
              totalItems={productsQuery.data.totalItems}
              totalPages={productsQuery.data.totalPages}
            />
          ) : null}
        </>
      ) : null}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={formProduct ? 'Editar produto' : 'Cadastrar produto'}
      >
        <ProductForm onSuccess={handleFormSuccess} product={formProduct} />
      </Modal>

      <Modal
        isOpen={Boolean(selectedProductId)}
        onClose={() => setSelectedProductId(null)}
        title="Detalhes do produto"
      >
        {selectedProductId ? <ProductDetails productId={selectedProductId} /> : null}
      </Modal>

      <ConfirmDialog
        confirmLabel="Remover produto"
        description={
          productToDelete
            ? `Esta ação removerá o produto "${productToDelete.name}" da listagem ativa.`
            : ''
        }
        isOpen={Boolean(productToDelete)}
        isPending={deleteProductMutation.isPending}
        onClose={() => setProductToDelete(null)}
        onConfirm={() => void confirmDeleteProduct()}
        title="Remover produto"
      />
    </div>
  );
}
