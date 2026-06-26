import { useState } from 'react';

import { DataTable, ErrorMessage, Loading, PageHeader, Pagination } from '@/components/ui';
import { useAuditLogs } from '@/features/admin/hooks/useAdminQueries';
import { formatDate } from '@/utils/formatDate';

export function AuditLogsPage() {
  const [page, setPage] = useState(1);
  const logsQuery = useAuditLogs(page);

  return (
    <div className="space-y-6">
      <PageHeader description="Registros de auditoria da aplicação." title="Auditoria" />
      {logsQuery.isLoading ? <Loading label="Carregando auditoria..." /> : null}
      {logsQuery.isError ? <ErrorMessage message="Não foi possível carregar a auditoria." /> : null}
      {logsQuery.data ? (
        <>
          <DataTable>
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Ação
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Entidade
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Usuário
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Criado em
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {logsQuery.data.items.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-4 font-medium text-slate-950">{log.action}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{log.entityName}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{log.userId ?? '-'}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {formatDate(log.createdAtUtc)}
                  </td>
                </tr>
              ))}
            </tbody>
          </DataTable>
          <Pagination
            hasNextPage={logsQuery.data.hasNextPage}
            hasPreviousPage={logsQuery.data.hasPreviousPage}
            onPageChange={setPage}
            page={logsQuery.data.page}
            totalItems={logsQuery.data.totalItems}
            totalPages={logsQuery.data.totalPages}
          />
        </>
      ) : null}
    </div>
  );
}
