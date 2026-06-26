import { useState } from 'react';

import {
  Button,
  DataTable,
  ErrorMessage,
  Loading,
  PageHeader,
  Pagination,
  StatusChip,
} from '@/components/ui';
import { useToast } from '@/components/ui/useToast';
import { useOutbox, useRetryOutbox } from '@/features/admin/hooks/useAdminQueries';
import { formatDate } from '@/utils/formatDate';

export function OutboxPage() {
  const [page, setPage] = useState(1);
  const { showToast } = useToast();
  const outboxQuery = useOutbox(page);
  const retryMutation = useRetryOutbox();

  async function handleRetry(id: string) {
    try {
      await retryMutation.mutateAsync(id);
      showToast('Mensagem enviada para reprocessamento.');
    } catch {
      showToast('Não foi possível reprocessar a mensagem.', 'error');
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader description="Mensagens pendentes e processadas da Outbox." title="Outbox" />
      {outboxQuery.isLoading ? <Loading label="Carregando outbox..." /> : null}
      {outboxQuery.isError ? <ErrorMessage message="Não foi possível carregar a outbox." /> : null}
      {outboxQuery.data ? (
        <>
          <DataTable>
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Tipo
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Tentativas
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Próxima tentativa
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {outboxQuery.data.items.map((message) => (
                <tr key={message.id}>
                  <td className="px-4 py-4 font-medium text-slate-950">{message.type}</td>
                  <td className="px-4 py-4">
                    <StatusChip status={message.status} />
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {message.retryCount}/{message.maxRetries}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {formatDate(message.nextAttemptAt)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Button
                      disabled={message.status !== 'Failed'}
                      isLoading={retryMutation.isPending}
                      onClick={() => void handleRetry(message.id)}
                      variant="secondary"
                    >
                      Reprocessar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </DataTable>
          <Pagination
            hasNextPage={outboxQuery.data.hasNextPage}
            hasPreviousPage={outboxQuery.data.hasPreviousPage}
            onPageChange={setPage}
            page={outboxQuery.data.page}
            totalItems={outboxQuery.data.totalItems}
            totalPages={outboxQuery.data.totalPages}
          />
        </>
      ) : null}
    </div>
  );
}
