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
import { NotificationChannelDetails } from '@/features/notification-channels/components/NotificationChannelDetails';
import { NotificationChannelForm } from '@/features/notification-channels/components/NotificationChannelForm';
import { NotificationChannelsTable } from '@/features/notification-channels/components/NotificationChannelsTable';
import { useDeleteNotificationChannel } from '@/features/notification-channels/hooks/useDeleteNotificationChannel';
import { useNotificationChannels } from '@/features/notification-channels/hooks/useNotificationChannels';
import type {
  NotificationChannel,
  NotificationChannelType,
} from '@/features/notification-channels/types/notificationChannel';

const pageSize = 20;

export function NotificationChannelsPage() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState<NotificationChannelType | 'all'>('all');
  const [isActive, setIsActive] = useState('true');
  const [search, setSearch] = useState('');
  const [formChannel, setFormChannel] = useState<NotificationChannel | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedChannelId, setSelectedChannelId] = useState<string | null>(null);
  const [channelToDelete, setChannelToDelete] = useState<NotificationChannel | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; tone: 'success' | 'error' } | null>(
    null,
  );
  const channelsQuery = useNotificationChannels({
    page,
    pageSize,
    search: type === 'all' ? search : `${type} ${search}`.trim(),
    isActive: isActive === 'all' ? undefined : isActive === 'true',
    sortBy: 'name',
    sortDirection: 'asc',
  });
  const deleteChannelMutation = useDeleteNotificationChannel();
  const channels = channelsQuery.data?.items ?? [];

  function showFeedback(message: string, tone: 'success' | 'error' = 'success') {
    setFeedback({ message, tone });
  }

  function openCreateForm() {
    setFeedback(null);
    setFormChannel(null);
    setIsFormOpen(true);
  }

  function openEditForm(channel: NotificationChannel) {
    setFeedback(null);
    setFormChannel(channel);
    setIsFormOpen(true);
  }

  async function confirmDeleteChannel() {
    if (!channelToDelete) {
      return;
    }

    try {
      await deleteChannelMutation.mutateAsync(channelToDelete.id);
      showFeedback('Canal removido com sucesso.');
      setChannelToDelete(null);
    } catch {
      showFeedback('Não foi possível remover o canal.', 'error');
    }
  }

  function handleFormSuccess(message: string) {
    showFeedback(message);
    setIsFormOpen(false);
    setFormChannel(null);
    setPage(1);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button onClick={openCreateForm}>Novo canal</Button>}
        description="Configure canais de notificação por Webhook ou E-mail."
        title="Canais de notificação"
      />

      <Card className="grid gap-4 lg:grid-cols-3">
        <Input
          label="Buscar"
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Nome ou destino"
          value={search}
        />
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="channel-type-filter">
            Tipo
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="channel-type-filter"
            onChange={(event) => {
              setType(event.target.value as NotificationChannelType | 'all');
              setPage(1);
            }}
            value={type}
          >
            <option value="all">Todos</option>
            <option value="Webhook">Webhook</option>
            <option value="Email">Email</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label
            className="block text-sm font-medium text-slate-700"
            htmlFor="channel-status-filter"
          >
            Status
          </label>
          <select
            className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            id="channel-status-filter"
            onChange={(event) => {
              setIsActive(event.target.value);
              setPage(1);
            }}
            value={isActive}
          >
            <option value="true">Ativos</option>
            <option value="false">Inativos</option>
            <option value="all">Todos</option>
          </select>
        </div>
      </Card>

      {feedback ? <FeedbackMessage message={feedback.message} tone={feedback.tone} /> : null}
      {channelsQuery.isLoading ? <Loading label="Carregando canais..." /> : null}
      {channelsQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar os canais." />
      ) : null}
      {!channelsQuery.isLoading && !channelsQuery.isError && channels.length === 0 ? (
        <EmptyState
          description="Crie o primeiro canal ou ajuste os filtros para visualizar resultados."
          title="Nenhum canal encontrado"
        />
      ) : null}
      {channels.length > 0 ? (
        <>
          <NotificationChannelsTable
            channels={channels}
            onDelete={setChannelToDelete}
            onEdit={openEditForm}
            onView={setSelectedChannelId}
          />
          {channelsQuery.data ? (
            <Pagination
              hasNextPage={channelsQuery.data.hasNextPage}
              hasPreviousPage={channelsQuery.data.hasPreviousPage}
              onPageChange={setPage}
              page={channelsQuery.data.page}
              totalItems={channelsQuery.data.totalItems}
              totalPages={channelsQuery.data.totalPages}
            />
          ) : null}
        </>
      ) : null}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={formChannel ? 'Editar canal' : 'Cadastrar canal'}
      >
        <NotificationChannelForm channel={formChannel} onSuccess={handleFormSuccess} />
      </Modal>

      <Modal
        isOpen={Boolean(selectedChannelId)}
        onClose={() => setSelectedChannelId(null)}
        title="Detalhes do canal"
      >
        {selectedChannelId ? <NotificationChannelDetails channelId={selectedChannelId} /> : null}
      </Modal>

      <ConfirmDialog
        confirmLabel="Remover canal"
        description={
          channelToDelete
            ? `Esta ação removerá o canal "${channelToDelete.name}" da listagem ativa.`
            : ''
        }
        isOpen={Boolean(channelToDelete)}
        isPending={deleteChannelMutation.isPending}
        onClose={() => setChannelToDelete(null)}
        onConfirm={() => void confirmDeleteChannel()}
        title="Remover canal"
      />
    </div>
  );
}
