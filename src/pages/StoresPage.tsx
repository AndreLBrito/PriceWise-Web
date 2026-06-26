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
import { StoreDetails } from '@/features/stores/components/StoreDetails';
import { StoreForm } from '@/features/stores/components/StoreForm';
import { StoresTable } from '@/features/stores/components/StoresTable';
import { useDeleteStore } from '@/features/stores/hooks/useDeleteStore';
import { useStores } from '@/features/stores/hooks/useStores';
import type { SortDirection, Store, StoreSortField } from '@/features/stores/types/store';

const pageSize = 20;

export function StoresPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isActive, setIsActive] = useState<string>('true');
  const [sortBy, setSortBy] = useState<StoreSortField>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [formStore, setFormStore] = useState<Store | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [storeToDelete, setStoreToDelete] = useState<Store | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; tone: 'success' | 'error' } | null>(
    null,
  );
  const storesQuery = useStores({
    page,
    pageSize,
    search,
    isActive: isActive === 'all' ? undefined : isActive === 'true',
    sortBy,
    sortDirection,
  });
  const deleteStoreMutation = useDeleteStore();

  const stores = storesQuery.data?.items ?? [];
  const hasStores = stores.length > 0;

  function showFeedback(message: string, tone: 'success' | 'error' = 'success') {
    setFeedback({ message, tone });
  }

  function openCreateForm() {
    setFeedback(null);
    setFormStore(null);
    setIsFormOpen(true);
  }

  function openEditForm(store: Store) {
    setFeedback(null);
    setFormStore(store);
    setIsFormOpen(true);
  }

  async function confirmDeleteStore() {
    if (!storeToDelete) {
      return;
    }

    try {
      await deleteStoreMutation.mutateAsync(storeToDelete.id);
      showFeedback('Loja removida com sucesso.');
      setStoreToDelete(null);
    } catch {
      showFeedback('Não foi possível remover a loja.', 'error');
    }
  }

  function handleFormSuccess(message: string) {
    showFeedback(message);
    setIsFormOpen(false);
    setFormStore(null);
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button onClick={openCreateForm}>Nova loja</Button>}
        description="Gerencie lojas monitoradas e origem dos preços."
        title="Lojas"
      />

      <Card className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <Input
          label="Buscar"
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Nome ou URL base"
          value={search}
        />
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="stores-status">
            Status
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="stores-status"
            onChange={(event) => {
              setIsActive(event.target.value);
              setPage(1);
            }}
            value={isActive}
          >
            <option value="true">Ativas</option>
            <option value="false">Inativas</option>
            <option value="all">Todas</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="stores-sort">
            Ordenar por
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="stores-sort"
            onChange={(event) => {
              setSortBy(event.target.value as StoreSortField);
              setPage(1);
            }}
            value={sortBy}
          >
            <option value="createdAt">Criação</option>
            <option value="updatedAt">Atualização</option>
            <option value="name">Nome</option>
            <option value="baseUrl">URL base</option>
            <option value="isActive">Status</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="stores-direction">
            Direção
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="stores-direction"
            onChange={(event) => {
              setSortDirection(event.target.value as SortDirection);
              setPage(1);
            }}
            value={sortDirection}
          >
            <option value="desc">Descendente</option>
            <option value="asc">Ascendente</option>
          </select>
        </div>
      </Card>

      {feedback ? <FeedbackMessage message={feedback.message} tone={feedback.tone} /> : null}
      {storesQuery.isLoading ? <Loading label="Carregando lojas..." /> : null}
      {storesQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar as lojas. Tente novamente em instantes." />
      ) : null}
      {!storesQuery.isLoading && !storesQuery.isError && !hasStores ? (
        <EmptyState
          description="Crie a primeira loja ou ajuste os filtros para visualizar resultados."
          title="Nenhuma loja encontrada"
        />
      ) : null}
      {!storesQuery.isLoading && !storesQuery.isError && hasStores ? (
        <>
          <StoresTable
            onDelete={setStoreToDelete}
            onEdit={openEditForm}
            onView={setSelectedStoreId}
            stores={stores}
          />
          {storesQuery.data ? (
            <Pagination
              hasNextPage={storesQuery.data.hasNextPage}
              hasPreviousPage={storesQuery.data.hasPreviousPage}
              onPageChange={setPage}
              page={storesQuery.data.page}
              totalItems={storesQuery.data.totalItems}
              totalPages={storesQuery.data.totalPages}
            />
          ) : null}
        </>
      ) : null}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={formStore ? 'Editar loja' : 'Cadastrar loja'}
      >
        <StoreForm onSuccess={handleFormSuccess} store={formStore} />
      </Modal>

      <Modal
        isOpen={Boolean(selectedStoreId)}
        onClose={() => setSelectedStoreId(null)}
        title="Detalhes da loja"
      >
        {selectedStoreId ? <StoreDetails storeId={selectedStoreId} /> : null}
      </Modal>

      <ConfirmDialog
        confirmLabel="Remover loja"
        description={
          storeToDelete
            ? `Esta ação removerá a loja "${storeToDelete.name}" da listagem ativa.`
            : ''
        }
        isOpen={Boolean(storeToDelete)}
        isPending={deleteStoreMutation.isPending}
        onClose={() => setStoreToDelete(null)}
        onConfirm={() => void confirmDeleteStore()}
        title="Remover loja"
      />
    </div>
  );
}
